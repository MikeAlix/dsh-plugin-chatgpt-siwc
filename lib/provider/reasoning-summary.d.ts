import type { WireItem } from './replay.js';
export declare class ReasoningSummary {
    private readonly parts;
    append(index: number, text: string): void;
    complete(index: number, text: string): void;
    completeFromItem(item: WireItem): void;
    get text(): string;
}
