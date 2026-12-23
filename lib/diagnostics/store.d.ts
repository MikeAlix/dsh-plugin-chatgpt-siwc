import type { DiagnosticsFilter, DiagnosticsSnapshot, RequestDiagnostic } from './types.js';
/** Each append re-reads under the Host writer lock, including across processes sharing a profile. */
export declare class DiagnosticsStore {
    readonly profileDir: string;
    private readonly filename;
    private records;
    private pending;
    private queue;
    private storageError?;
    private blocked;
    private disposed;
    constructor(profileDir: string);
    record(value: RequestDiagnostic): void;
    private flush;
    snapshot(filter?: DiagnosticsFilter, includeRecords?: boolean): Promise<DiagnosticsSnapshot>;
    query(filter?: DiagnosticsFilter): Promise<DiagnosticsSnapshot>;
    dispose(): Promise<void>;
}
