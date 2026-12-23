import type { ContentBlock, ReplayEnvelope, AssistantMessage } from '@deepseek-ai/dsh-llm';
import type { ToolIdentity } from './tools.js';
export type WireItem = Record<string, unknown>;
export interface EmptyOutput {
    outputIndex: number;
    item: WireItem;
}
export interface ReplayBlock {
    fingerprint: string;
    item: WireItem;
    tool?: ToolIdentity;
    outputIndex?: number;
    partIndex?: number;
    itemFingerprints?: readonly string[];
    visiblePartIndices?: readonly number[];
}
export interface ReplayContext {
    connectionId: string;
    replayScope?: string;
    legacyConnectionId?: string;
    model: string;
    sessionId?: string;
    wireSessionId?: string;
    reasoningEffort?: string;
}
export interface NativeItemProjection {
    outputIndex: number;
    item: WireItem;
    tool?: ToolIdentity;
    visibleParts: readonly {
        blockIndex: number;
        partIndex: number;
        blockFingerprint: string;
    }[];
}
export interface ReplayProjection {
    item: WireItem;
    index: number;
    order: number;
    partOrder?: number;
}
export type ReplayDiagnosticReason = 'intact' | 'edited' | 'compacted' | 'reordered' | 'scope-changed' | 'model-changed' | 'missing-metadata';
export interface ReplayDiagnosticStats {
    totalBlocks: number;
    nativeBlocks: number;
    degradedBlocks: number;
    reasons: ReplayDiagnosticReason[];
}
export declare function fingerprint(block: ContentBlock): string;
export declare function isEmptyMessage(item: WireItem): boolean;
export declare function scopeMatches(response: Record<string, unknown>, context: ReplayContext): boolean;
export declare function replayEnvelope(context: ReplayContext, blocks: ReplayBlock[], responseId?: string, emptyItems?: readonly EmptyOutput[]): ReplayEnvelope;
export declare function assistantReasoningEffort(message: AssistantMessage, context: ReplayContext): string | undefined;
export declare function retainedReplay(message: AssistantMessage, context: ReplayContext): (ReplayBlock | undefined)[];
/** Complete native items are reused only while every one of their visible blocks remains intact. */
export declare function nativeReplay(message: AssistantMessage, replay: readonly (ReplayBlock | undefined)[]): Map<number, ReplayProjection>;
export declare function emptyReplay(message: AssistantMessage, replay: readonly (ReplayBlock | undefined)[], native: ReadonlyMap<number, ReplayProjection>): ReplayProjection[];
export declare function analyzeAssistantReplay(message: AssistantMessage, context: ReplayContext): {
    replay: (ReplayBlock | undefined)[];
    native: Map<number, ReplayProjection>;
    slotMeta: (ReplayBlock | undefined)[];
    trustedOrder: boolean;
    reordered: boolean;
    reasons: ReplayDiagnosticReason[];
};
