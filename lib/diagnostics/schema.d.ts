import { z } from 'zod';
import type { DiagnosticsFilter, DiagnosticsSnapshot, RequestDiagnostic } from './types.js';
export declare const requestCategorySchema: z.ZodEnum<{
    conversation: "conversation";
    subagent: "subagent";
    compaction: "compaction";
    "session-title": "session-title";
    independent: "independent";
    "connection-test": "connection-test";
}>;
export declare const diagnosticReasonSchema: z.ZodEnum<{
    "health-check-failed": "health-check-failed";
    "connection-limit": "connection-limit";
    "planned-rotation": "planned-rotation";
    "cold-connection": "cold-connection";
    "no-baseline": "no-baseline";
    "unconfirmed-response": "unconfirmed-response";
    "settings-changed": "settings-changed";
    "prefix-changed": "prefix-changed";
    continued: "continued";
    "previous-response-missing": "previous-response-missing";
    "socket-fallback": "socket-fallback";
    "ws-cooldown": "ws-cooldown";
    "not-started": "not-started";
    "independent-call": "independent-call";
    "websocket-disabled": "websocket-disabled";
}>;
export declare const replayReasonSchema: z.ZodEnum<{
    intact: "intact";
    edited: "edited";
    compacted: "compacted";
    reordered: "reordered";
    "scope-changed": "scope-changed";
    "model-changed": "model-changed";
    "missing-metadata": "missing-metadata";
}>;
export declare const diagnosticsFilterSchema: z.ZodType<DiagnosticsFilter>;
export declare const cacheDiagnosticStatusSchema: z.ZodEnum<{
    cache_hit: "cache_hit";
    cache_miss: "cache_miss";
    comparison_response_not_found: "comparison_response_not_found";
    unavailable: "unavailable";
}>;
export declare const cacheDiagnosticReasonSchema: z.ZodEnum<{
    unknown: "unknown";
    compaction: "compaction";
    model: "model";
    service_tier: "service_tier";
    tools: "tools";
    reasoning_effort: "reasoning_effort";
    format: "format";
    response_format: "response_format";
    verbosity: "verbosity";
    prefix_mismatch: "prefix_mismatch";
    ttl_expired: "ttl_expired";
    cache_evicted: "cache_evicted";
}>;
export declare const diagnosticRecordSchema: z.ZodType<RequestDiagnostic>;
export declare const diagnosticSnapshotSchema: z.ZodType<DiagnosticsSnapshot>;
