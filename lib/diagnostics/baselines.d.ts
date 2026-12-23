import type { SystemPromptSource } from './types.js';
export declare const baselineRetentionMs: number;
export declare const maxRouteBaselines = 128;
export declare const maxPrefixBaselines = 128;
export declare const maxBaselineItems = 4096;
export declare const maxBaselineBytes: number;
export interface RouteBaseline {
    lane: string;
    startedAt: number;
    updatedAt: number;
    account: string;
    connection: string;
    model: string;
    wire: string;
    runtimeId?: string;
    attemptId?: string;
    baselineRequestId?: string;
}
export interface PrefixBaseline {
    lane: string;
    scope: string;
    keyId: string;
    startedAt: number;
    updatedAt: number;
    baselineRequestId: string;
    runtimeId?: string;
    attemptId?: string;
    instructions: string;
    tools: string;
    settings: string;
    policy?: string;
    developerHashes?: string[];
    systemPromptSource?: SystemPromptSource;
    items: string[];
    expectedNextInputHashes?: string[];
}
export declare class BaselineStore {
    private readonly filename?;
    private readonly routes;
    private readonly prefixes;
    private readonly deletedPrefixLanes;
    private clearedAll;
    private keyId?;
    private queue;
    constructor(profileDir?: string, keyId?: string);
    private loadSources;
    rotateKey(keyId: string): void;
    getRoute(lane: string, now?: number): RouteBaseline | undefined;
    setRoute(entry: RouteBaseline, now?: number): void;
    getPrefix(lane: string, keyId: string, now?: number): PrefixBaseline | undefined;
    setPrefix(entry: PrefixBaseline, now?: number): void;
    deletePrefix(lane: string, now?: number): void;
    deletePrefixScope(scope: string, now?: number): void;
    clear(): Promise<void>;
    flush(): Promise<void>;
    private scheduleWrite;
}
