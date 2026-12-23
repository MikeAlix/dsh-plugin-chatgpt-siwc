import { LlmError } from '@deepseek-ai/dsh-llm';
export function authorizeCall(state, options) {
    if (options.sessionId || state.allowBackground)
        return;
    throw new LlmError('请在插件设置中允许独立调用使用 ChatGPT 计划。', 'SIWC_CONSENT_REQUIRED');
}
