import { type GenerateOptions, type ImageBlock, type ImageAttachmentAccessResolver } from '@deepseek-ai/dsh-llm';
import { type ReplayContext, type ReplayDiagnosticStats, type WireItem } from './replay.js';
import { type ToolIdentity } from './tools.js';
export type { ReplayDiagnosticReason, ReplayDiagnosticStats } from './replay.js';
export type ResolveImage = (block: ImageBlock, signal?: AbortSignal) => Promise<string>;
export interface CachePolicyView {
    mode?: 'implicit';
    ttl?: '30m' | '12h';
    breakpointVersion?: number;
    policyHash: string;
}
export interface RequestEnhancements {
    cacheOptions?: {
        mode?: 'implicit';
        ttl?: '30m' | '12h';
        comparisonResponseId?: string;
        cacheKey?: string;
        breakpointVersion?: number;
    };
    toolUpdate?: 'addition-only';
    configurationUpdate?: boolean;
    initialReasoningEffort?: string;
}
export interface RequestProjection {
    body: WireItem;
    identities: ToolIdentity[];
    semanticSettings: WireItem;
    cachePolicy: CachePolicyView;
    replayStats: ReplayDiagnosticStats;
}
export declare function buildRequest(options: GenerateOptions, context: ReplayContext, image?: ResolveImage, imageAccess?: ImageAttachmentAccessResolver, enhancements?: RequestEnhancements): Promise<RequestProjection>;
