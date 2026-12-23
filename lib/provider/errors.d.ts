import { LlmError } from '@deepseek-ai/dsh-llm';
export declare class ProviderError extends LlmError {
    readonly providerCode: string;
    readonly param?: string | undefined;
    readonly event?: Record<string, unknown> | undefined;
    constructor(providerCode: string, param?: string | undefined, status?: number, requestId?: string, retryAfterMs?: number, event?: Record<string, unknown> | undefined);
}
export declare function safeIdentifier(value: unknown): string | undefined;
export declare function providerError(value: unknown, response?: Response, event?: Record<string, unknown>): ProviderError;
export declare function checkResponse(response: Response): Promise<void>;
