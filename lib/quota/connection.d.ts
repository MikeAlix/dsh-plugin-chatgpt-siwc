import type { QuotaSnapshot } from './types.js';
export interface QuotaView {
    state: 'ready' | 'unavailable';
    snapshot?: QuotaSnapshot;
    error?: string;
}
export interface CodexQuotaView {
    sourceKey?: string;
    persistentLink?: boolean;
    linkedToCurrent?: boolean;
    state: 'disconnected' | 'connecting' | 'ready' | 'unavailable';
    email?: string;
    planType?: string;
    snapshot?: QuotaSnapshot;
    error?: string;
}
export interface QuotaRpc {
    request(method: string, params?: unknown): Promise<unknown>;
    onNotification(listener: (method: string, params: unknown) => void): () => void;
    onClose?(listener: () => void): () => void;
    close(): Promise<void>;
}
export interface QuotaDependencies {
    start?: (home: string) => Promise<QuotaRpc>;
    browser?: (url: string) => Promise<void>;
}
interface SourceCallbacks {
    clear(source: string): Promise<void>;
    remember(source: string, persistent: boolean): Promise<void>;
    available(source: string): boolean;
}
/** One isolated Codex login and its account-scoped quota snapshot. */
export declare class QuotaConnection {
    readonly id: string;
    private readonly home;
    private readonly dependencies;
    private readonly sources;
    private readonly nonce;
    private sourceKey?;
    private persistent;
    private view;
    private rpc?;
    private starting?;
    private loginId?;
    private earlyCompletion?;
    private disposed;
    private generation;
    private readonly reads;
    constructor(id: string, home: string, dependencies: QuotaDependencies, sources: SourceCallbacks, knownSource?: string);
    get revision(): number;
    status(): CodexQuotaView;
    private client;
    private completeLogin;
    refresh(allowConnecting?: boolean): Promise<void>;
    private readQuota;
    private resetSource;
    connect(): Promise<void>;
    cancel(): Promise<void>;
    disconnect(): Promise<boolean>;
    dispose(): Promise<void>;
}
export {};
