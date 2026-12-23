import type { GenerateOptions } from '@deepseek-ai/dsh-llm';
import type { SessionStore } from '@deepseek-ai/dsh-session';
import { type ReplayContext } from './replay.js';
export interface DurabilityDiagnostic {
    reason: 'no-candidate' | 'session-missing' | 'flush-failed' | 'history-mismatch' | 'confirmed' | 'error';
    candidates: number;
    confirmed: number;
}
/** A returned ID is backed by the current DSH surface AND a completed durability barrier. */
export declare function confirmedResponses(store: Pick<SessionStore, 'get' | 'flush'>, options: GenerateOptions, context: ReplayContext, observe?: (value: DurabilityDiagnostic) => void, candidateResponseIds?: ReadonlySet<string>): Promise<ReadonlySet<string>>;
