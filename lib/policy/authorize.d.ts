import { type GenerateOptions } from '@deepseek-ai/dsh-llm';
import type { StoredState } from '../storage/state.js';
export interface SessionLineage {
    origin?: string;
    parentSession?: string;
}
export declare function authorizeCall(state: StoredState, options: GenerateOptions): void;
