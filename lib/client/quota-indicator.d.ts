import type { SiwcStatus } from '../api/types.js';
export interface QuotaIndicatorView {
    remaining?: number;
    windows: {
        label: string;
        remaining: number;
        resetsAt?: number;
    }[];
    credits?: string;
    updatedAt?: number;
    message?: string;
    stale?: boolean;
}
export declare function quotaIndicator(status: SiwcStatus, model?: string): QuotaIndicatorView;
export declare function quotaDuration(minutes: number): string;
export declare function formatQuotaTime(timestamp: number): string;
