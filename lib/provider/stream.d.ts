import { type StreamChunk, type TokenUsage } from '@deepseek-ai/dsh-llm';
import { type ReplayContext } from './replay.js';
import { type ToolIdentity } from './tools.js';
export declare function parseUsage(raw: unknown): TokenUsage | undefined;
export declare function parseStream(response: Response, identities: readonly ToolIdentity[], context: ReplayContext, signal?: AbortSignal): AsyncGenerator<StreamChunk>;
export declare function parseEvents(events: AsyncIterable<Record<string, unknown>>, identities: readonly ToolIdentity[], context: ReplayContext, signal?: AbortSignal, response?: Response): AsyncGenerator<StreamChunk>;
