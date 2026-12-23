import type { RequestDiagnostic } from './types.js';
type RecordValue = Record<string, unknown>;
export declare function requestMetadata(body: RecordValue): NonNullable<RequestDiagnostic['request']>;
export declare function usageObservation(value: unknown): NonNullable<RequestDiagnostic['metering']>;
export declare function observeEvent(record: RequestDiagnostic, event: RecordValue, hash: (value: unknown) => string): void;
export {};
