import { type WireItem } from './replay.js';
export type WireEventCategory = 'delta' | 'reasoning-summary-done' | 'item-added' | 'item-done' | 'completed' | 'incomplete' | 'failed' | 'status';
export interface WireEventClassification {
    category: WireEventCategory;
    emitsOutput: boolean;
    terminal: boolean;
}
export declare function reasoningSummaryText(item: WireItem): string;
/** Shared between transport retry boundaries and stream block materialization. */
export declare function classifyWireEvent(event: Record<string, unknown>): WireEventClassification;
