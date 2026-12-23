import { ReasoningEffortId, type LlmResolvedModelInfo } from '@deepseek-ai/dsh-llm';
export interface CatalogModel extends LlmResolvedModelInfo {
    /** The account's maximum capacity, separate from its normal context budget. */
    maxContextWindow?: number;
    /** Preserved even when the account omits its selectable effort list. */
    defaultReasoningEffort?: ReasoningEffortId;
    /** A partial capability declaration when no complete modality list exists. */
    imageInput?: boolean;
}
type ModelRecord = Record<string, unknown>;
export declare function record(value: unknown): ModelRecord | undefined;
export declare function modelCapabilities(model: ModelRecord): Omit<CatalogModel, 'provider' | 'id' | 'name'>;
export {};
