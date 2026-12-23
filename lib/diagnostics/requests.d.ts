import type { GenerateOptions, TokenUsage } from '@deepseek-ai/dsh-llm';
import type { ProviderConnection } from '../provider/adapter.js';
import type { DisconnectDiagnostic, TransportDecision } from '../provider/transport/index.js';
import type { DiagnosticsStore } from './store.js';
import type { RequestCategory, RequestDiagnostic } from './types.js';
export interface DiagnosticSecret {
    keyId: string;
    secret: Buffer | Uint8Array | string;
    expiresAt?: number;
}
export interface RequestDiagnosticsOptions {
    profileDir?: string;
    secret?: DiagnosticSecret;
    onSecretExpired?: () => void;
}
export type TimingStage = 'request-ready' | 'handshake-start' | 'handshake-end' | 'request-sent' | 'first-event' | 'first-content' | 'first-text' | 'terminal';
/** Only keyed fingerprints survive request preparation; no text is retained by this observer. */
export declare class RequestDiagnostics {
    private readonly store;
    private readonly classify;
    private secret;
    private keyId?;
    private secretExpiresAt?;
    private readonly onSecretExpired?;
    private readonly runtimeId;
    private readonly baselines;
    constructor(store: Pick<DiagnosticsStore, 'record'>, classify: (options: GenerateOptions) => RequestCategory, options?: RequestDiagnosticsOptions);
    private ensureValidSecret;
    rotateSecret(secret: DiagnosticSecret): void;
    clearBaselines(): Promise<void>;
    flushBaselines(): Promise<void>;
    begin(connection: ProviderConnection, options: GenerateOptions, category?: RequestCategory): RequestTrace;
    private routing;
    private prefix;
    private captureExpectedOutput;
}
export declare class RequestTrace {
    private readonly record;
    private readonly prepare;
    private readonly save;
    private readonly observeWire;
    private readonly observeServer;
    private readonly hasSeenUsage;
    private readonly markSeenUsage;
    private readonly commitBaselines;
    private readonly start;
    private ended;
    private attemptUsageCounted;
    private lastCountedResponseHash?;
    private attempt;
    private readonly terminalWrites;
    private lastTerminalWriteKey?;
    private incompleteCountedWrite;
    private countedWrites;
    private cacheWriteTotal;
    constructor(record: RequestDiagnostic, prepare: (body: Record<string, unknown>) => void, save: (record: RequestDiagnostic) => void, observeWire: (id: string) => void, observeServer: (event: Record<string, unknown>) => void, hasSeenUsage?: (key: string) => boolean, markSeenUsage?: (key: string) => void, commitBaselines?: () => void);
    body(body: Record<string, unknown>): void;
    wireSession(id: string): void;
    timing(stage: TimingStage, timestamp?: number): void;
    replay(stats: NonNullable<RequestDiagnostic['replay']>): void;
    event(event: Record<string, unknown>): void;
    durability(summary: NonNullable<RequestDiagnostic['durability']>): void;
    decision: (decision: TransportDecision | RequestDiagnostic["transport"][number]) => void;
    disconnect: (disconnect: DisconnectDiagnostic | NonNullable<RequestDiagnostic["disconnect"]>) => void;
    private observeTerminalWrite;
    private updateCacheWrite;
    usage(usage: TokenUsage): void;
    finish(outcome: RequestDiagnostic['outcome']): void;
}
