import { LlmError, ToolCallId } from '@deepseek-ai/dsh-llm';
import { classifyWireEvent, reasoningSummaryText } from './events.js';
import { ReasoningSummary } from './reasoning-summary.js';
import { fingerprint, isEmptyMessage, replayEnvelope } from './replay.js';
import { resolveTool } from './tools.js';
import { providerError } from './errors.js';
import { readEvents } from './sse.js';
export function parseUsage(raw) {
    if (!raw || typeof raw !== 'object')
        return undefined;
    const value = raw;
    const input = value.input_tokens;
    const output = value.output_tokens;
    if (typeof input !== 'number' || typeof output !== 'number' || !Number.isFinite(input) || !Number.isFinite(output) || input < 0 || output < 0)
        return undefined;
    const details = value.input_tokens_details;
    const cached = details?.cached_tokens !== undefined ? details.cached_tokens : undefined;
    if (cached !== undefined && (typeof cached !== 'number' || !Number.isFinite(cached) || !Number.isSafeInteger(cached) || cached < 0 || cached > input))
        return undefined;
    const cacheWrite = details?.cache_write_tokens !== undefined ? details.cache_write_tokens : undefined;
    if (cacheWrite !== undefined && (typeof cacheWrite !== 'number' || !Number.isFinite(cacheWrite) || !Number.isSafeInteger(cacheWrite) || cacheWrite < 0 || (cached ?? 0) + cacheWrite > input))
        return undefined;
    const reasoning = value.output_tokens_details?.reasoning_tokens;
    const usage = {
        inputTokens: input - (cached ?? 0) - (cacheWrite ?? 0),
        outputTokens: output,
        ...(cached === undefined ? {} : { cacheReadTokens: cached }),
        ...(cacheWrite === undefined ? {} : { cacheWriteTokens: cacheWrite }),
    };
    if (typeof value.total_tokens === 'number' && value.total_tokens === input + output)
        usage.totalTokens = value.total_tokens;
    if (typeof reasoning === 'number' && Number.isFinite(reasoning) && reasoning >= 0)
        usage.reasoningTokens = reasoning;
    return usage;
}
export async function* parseStream(response, identities, context, signal) {
    if (!response.body)
        throw new LlmError('ChatGPT 响应缺少流。', 'SIWC_INVALID_STREAM');
    yield* parseEvents(readEvents(response.body, signal), identities, context, signal, response);
}
export async function* parseEvents(events, identities, context, signal, response) {
    const blocks = [];
    const items = new Map();
    const completedReasoning = new Set();
    const summaries = new Map();
    let completed = false;
    const open = (output, kind, part = 0) => {
        const normalizedPart = kind === 'reasoning' ? 0 : part;
        const key = `${output}:${kind}:${normalizedPart}`;
        const existing = blocks.find(block => block.key === key);
        if (existing)
            return [existing, []];
        const item = items.get(output) ?? {};
        let content;
        let tool;
        if (kind === 'tool-call') {
            if (typeof item.name !== 'string' || typeof item.call_id !== 'string') {
                throw new LlmError('ChatGPT 工具调用缺少标识。', 'SIWC_INVALID_STREAM');
            }
            tool = resolveTool(identities, item.name, typeof item.namespace === 'string' ? item.namespace : undefined);
            content = { type: 'tool-call', id: ToolCallId(item.call_id), name: tool.original, arguments: '' };
        }
        else
            content = { type: kind, text: '' };
        const block = { index: blocks.length, key, output, part: normalizedPart, block: content, item, closed: false, tool };
        blocks.push(block);
        return [block, [{ type: 'block-start', index: block.index, blockType: content.type }]];
    };
    const close = (block) => {
        if (block.closed)
            return [];
        block.closed = true;
        return [{ type: 'block-end', index: block.index, block: block.block }];
    };
    const flushReasoning = (beforeOutput) => {
        const chunks = [];
        for (const index of [...completedReasoning].sort((a, b) => a - b)) {
            if (index >= beforeOutput)
                continue;
            completedReasoning.delete(index);
            const item = items.get(index);
            if (!item || item.type !== 'reasoning')
                continue;
            const [block, start] = open(index, 'reasoning');
            chunks.push(...start);
            block.item = item;
            chunks.push(...close(block));
        }
        return chunks;
    };
    const delta = (block, text) => {
        if (block.closed)
            throw new LlmError('ChatGPT 已结束的内容块收到增量。', 'SIWC_INVALID_STREAM');
        if (block.block.type === 'tool-call') {
            block.block.arguments += text;
            return { type: 'tool-call-delta', index: block.index, id: block.block.id, name: block.block.name, argumentsDelta: text };
        }
        if (block.block.type !== 'text' && block.block.type !== 'reasoning')
            throw new LlmError('流块类型错误。', 'SIWC_INVALID_STREAM');
        block.block.text += text;
        return { type: block.block.type === 'text' ? 'text-delta' : 'reasoning-delta', index: block.index, text };
    };
    const updateSummary = (output, index, text, done) => {
        const summary = summaries.get(output) ?? new ReasoningSummary();
        summaries.set(output, summary);
        if (done)
            summary.complete(index, text);
        else
            summary.append(index, text);
        const chunks = flushReasoning(output);
        const [block, start] = open(output, 'reasoning');
        chunks.push(...start);
        if (block.closed)
            throw new LlmError('ChatGPT 已结束的内容块收到增量。', 'SIWC_INVALID_STREAM');
        const textToDisplay = summary.text;
        // Revised or reordered parts replace the display when the block ends.
        if (block.block.type === 'reasoning' && textToDisplay.startsWith(block.block.text)) {
            const remaining = textToDisplay.slice(block.block.text.length);
            if (remaining)
                chunks.push(delta(block, remaining));
        }
        return chunks;
    };
    const finalizeItem = (output, item, fromCompleted = false) => {
        const chunks = [];
        if (!['message', 'function_call', 'reasoning'].includes(String(item.type))) {
            throw new LlmError('ChatGPT 返回了未支持的输出类型。', 'SIWC_UNSUPPORTED_OUTPUT');
        }
        items.set(output, item);
        if (item.type !== 'reasoning')
            completedReasoning.delete(output);
        if (item.type === 'function_call') {
            chunks.push(...flushReasoning(output));
            const [block, start] = open(output, 'tool-call');
            chunks.push(...start);
            if (!block.closed && block.block.type === 'tool-call' && block.block.arguments === '' && typeof item.arguments === 'string' && item.arguments.length > 0) {
                chunks.push(delta(block, item.arguments));
            }
            if (block.block.type === 'tool-call' && block.block.arguments !== item.arguments) {
                throw new LlmError('ChatGPT 工具参数与流式结果不一致。', 'SIWC_INVALID_STREAM');
            }
        }
        else if (item.type === 'message' && Array.isArray(item.content)) {
            for (const [part, value] of item.content.entries()) {
                if (value.type !== 'output_text' && value.type !== 'refusal')
                    continue;
                const final = value.type === 'refusal' ? value.refusal : value.text;
                const existing = blocks.find(block => block.key === `${output}:text:${part}`);
                if (!existing && (typeof final !== 'string' || final.length === 0))
                    continue;
                chunks.push(...flushReasoning(output));
                const [block, start] = open(output, 'text', part);
                chunks.push(...start);
                if (!block.closed && block.block.type === 'text' && block.block.text === '' && typeof final === 'string' && final.length > 0) {
                    chunks.push(delta(block, final));
                }
                if (block.block.type === 'text' && block.block.text !== final) {
                    throw new LlmError('ChatGPT 文本与流式结果不一致。', 'SIWC_INVALID_STREAM');
                }
            }
        }
        else if (item.type === 'reasoning') {
            const summary = reasoningSummaryText(item);
            const existing = blocks.find(block => block.key === `${output}:reasoning:0`);
            const streamed = summaries.get(output);
            if (fromCompleted || existing || summary || streamed?.text) {
                completedReasoning.delete(output);
                chunks.push(...flushReasoning(output));
                const [block, start] = open(output, 'reasoning');
                chunks.push(...start);
                if (!block.closed && block.block.type === 'reasoning') {
                    if (streamed) {
                        streamed.completeFromItem(item);
                        const textToDisplay = streamed.text;
                        if (textToDisplay.startsWith(block.block.text)) {
                            const remaining = textToDisplay.slice(block.block.text.length);
                            if (remaining)
                                chunks.push(delta(block, remaining));
                        }
                        block.block.text = textToDisplay;
                    }
                    else if (block.block.text === '' && summary)
                        chunks.push(delta(block, summary));
                }
            }
            else {
                completedReasoning.add(output);
            }
        }
        for (const block of blocks.filter(block => block.output === output)) {
            block.item = item;
            chunks.push(...close(block));
        }
        return chunks;
    };
    try {
        for await (const event of events) {
            signal?.throwIfAborted();
            const type = event.type;
            const classification = classifyWireEvent(event);
            const output = typeof event.output_index === 'number' ? event.output_index : -1;
            const part = typeof event.content_index === 'number' ? event.content_index : 0;
            if (type === 'response.created' && !blocks.length) {
                items.clear();
                completedReasoning.clear();
                summaries.clear();
            }
            else if (classification.category === 'item-added') {
                if (output === 0 && !blocks.length) {
                    items.clear();
                    completedReasoning.clear();
                    summaries.clear();
                }
                const item = event.item;
                items.set(output, item);
                if (item?.type !== 'reasoning')
                    completedReasoning.delete(output);
                if (classification.emitsOutput) {
                    yield* flushReasoning(output);
                    yield* open(output, 'tool-call')[1];
                }
            }
            else if (classification.category === 'delta') {
                if (!classification.emitsOutput)
                    continue;
                if (type === 'response.reasoning_summary_text.delta') {
                    const summaryIndex = typeof event.summary_index === 'number' ? event.summary_index : 0;
                    yield* updateSummary(output, summaryIndex, event.delta, false);
                    continue;
                }
                const kind = type === 'response.function_call_arguments.delta' ? 'tool-call'
                    : 'text';
                yield* flushReasoning(output);
                const [block, start] = open(output, kind, part);
                yield* start;
                yield delta(block, event.delta);
            }
            else if (classification.category === 'reasoning-summary-done') {
                if (!classification.emitsOutput)
                    continue;
                const summaryIndex = typeof event.summary_index === 'number' ? event.summary_index : 0;
                const text = type === 'response.reasoning_summary_text.done' ? event.text : event.part.text;
                yield* updateSummary(output, summaryIndex, text, true);
            }
            else if (classification.category === 'item-done') {
                yield* finalizeItem(output, event.item);
            }
            else if (classification.category === 'failed') {
                const usage = parseUsage(event.response?.usage ?? event.usage);
                if (usage)
                    yield { type: 'usage', usage };
                throw providerError(type === 'error' ? event : event.response?.error, response);
            }
            else if (classification.category === 'incomplete') {
                const usage = parseUsage(event.response?.usage ?? event.usage);
                if (usage)
                    yield { type: 'usage', usage };
                throw new LlmError('ChatGPT 响应未完整结束。', 'SIWC_INCOMPLETE');
            }
            else if (classification.category === 'completed') {
                const result = event.response;
                if (result.status !== undefined && result.status !== 'completed') {
                    throw new LlmError('ChatGPT 响应终态无效。', 'SIWC_INVALID_STREAM');
                }
                completedReasoning.clear();
                const emptyOutputs = [];
                if (Array.isArray(result.output)) {
                    for (const [index, item] of result.output.entries()) {
                        yield* finalizeItem(index, item, true);
                        if (isEmptyMessage(item) && !blocks.some(block => block.output === index)) {
                            emptyOutputs.push({ outputIndex: index, item });
                        }
                    }
                }
                for (const block of blocks)
                    yield* close(block);
                const usage = parseUsage(result.usage);
                if (usage)
                    yield { type: 'usage', usage };
                const metadata = blocks.map(block => ({
                    fingerprint: fingerprint(block.block), item: block.item, outputIndex: block.output, partIndex: block.part,
                    ...(block.tool ? { tool: block.tool } : {}),
                }));
                if (!blocks.length)
                    throw new LlmError('ChatGPT 返回了空响应。', 'EMPTY_RESPONSE');
                const effort = context.reasoningEffort ?? (typeof result.reasoning?.effort === 'string' ? result.reasoning.effort : undefined);
                yield { type: 'finish', reason: { kind: blocks.some(block => block.block.type === 'tool-call') ? 'tool-calls' : 'stop' },
                    replayState: replayEnvelope(effort ? { ...context, reasoningEffort: effort } : context, metadata, typeof result.id === 'string' ? result.id : undefined, emptyOutputs) };
                completed = true;
                return;
            }
        }
        signal?.throwIfAborted();
        throw new LlmError('ChatGPT 响应流在完成前中断。', 'SIWC_STREAM_INTERRUPTED');
    }
    catch (error) {
        for (const block of blocks) {
            const summary = summaries.get(block.output);
            if (!block.closed && block.block.type === 'reasoning' && summary)
                block.block.text = summary.text;
            yield* close(block);
        }
        throw error;
    }
    finally {
        if (!completed)
            signal?.throwIfAborted();
    }
}
