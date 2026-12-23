import type { DiagnosticGroup, DiagnosticsFilter, DiagnosticsSnapshot, RequestDiagnostic, UnifiedDiagnosticMetrics } from './types.js';
export type { UnifiedDiagnosticMetrics } from './types.js';
export declare function filterDiagnosticsRecords(records: readonly RequestDiagnostic[], filter?: DiagnosticsFilter): RequestDiagnostic[];
export declare function findReconnectBaseline(current: RequestDiagnostic, records: readonly RequestDiagnostic[]): RequestDiagnostic | undefined;
export declare function summarizeDiagnosticsRecords(records: readonly RequestDiagnostic[]): {
    groups: DiagnosticGroup[];
    reasons: {
        reason: string;
        requests: number;
    }[];
    metrics: UnifiedDiagnosticMetrics;
};
export declare const summarizeFilteredDiagnostics: typeof summarizeDiagnosticsRecords;
export declare function recordCacheWriteTokens(record: RequestDiagnostic): number | undefined;
export declare function recordOtherInputTokens(record: RequestDiagnostic): number | undefined;
export declare function unifiedMetrics(records: readonly RequestDiagnostic[]): UnifiedDiagnosticMetrics;
export declare function exportDiagnosticsJson(snapshot: DiagnosticsSnapshot, filter?: DiagnosticsFilter): string;
export declare function exportDiagnosticsCsv(snapshot: DiagnosticsSnapshot, filter?: DiagnosticsFilter): string;
