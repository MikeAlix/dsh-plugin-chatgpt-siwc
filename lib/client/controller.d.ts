import type { RemoteResult } from '@deepseek-ai/dsh-typert-protocol';
import type { SiwcStatus, CacheSettings, ContextWindowSetting, QuotaLinkSetting } from '../api/types.js';
import type { DiagnosticsFilter, DiagnosticsSnapshot } from '../diagnostics/types.js';
export interface RemoteFace {
    queryDiagnostics(filter: DiagnosticsFilter): Promise<RemoteResult<DiagnosticsSnapshot>>;
    setContextWindow(setting: ContextWindowSetting): Promise<RemoteResult<SiwcStatus>>;
    setCacheSettings(settings: CacheSettings): Promise<RemoteResult<SiwcStatus>>;
    status(): Promise<RemoteResult<SiwcStatus>>;
    linkCodexQuota(setting: QuotaLinkSetting): Promise<RemoteResult<SiwcStatus>>;
    unlinkCodexQuota(accountId: string): Promise<RemoteResult<SiwcStatus>>;
    refreshQuota(): Promise<RemoteResult<SiwcStatus>>;
    addCodexQuota(): Promise<RemoteResult<SiwcStatus>>;
    selectCodexQuota(accountId: string): Promise<RemoteResult<SiwcStatus>>;
    removeCodexQuota(accountId: string): Promise<RemoteResult<SiwcStatus>>;
    connectCodexQuota(): Promise<RemoteResult<SiwcStatus>>;
    cancelCodexQuota(): Promise<RemoteResult<SiwcStatus>>;
    disconnectCodexQuota(): Promise<RemoteResult<SiwcStatus>>;
    addAccount(): Promise<RemoteResult<SiwcStatus>>;
    switchAccount(accountId: string): Promise<RemoteResult<SiwcStatus>>;
    removeAccount(accountId: string): Promise<RemoteResult<SiwcStatus>>;
    reauthorizeAccount(accountId: string): Promise<RemoteResult<SiwcStatus>>;
    beginSignIn(): Promise<RemoteResult<SiwcStatus>>;
    cancelSignIn(): Promise<RemoteResult<SiwcStatus>>;
    signOut(): Promise<RemoteResult<SiwcStatus>>;
    refreshModels(): Promise<RemoteResult<SiwcStatus>>;
    probeModel(modelId: string): Promise<RemoteResult<SiwcStatus>>;
    authorizeSession(sessionId: string): Promise<RemoteResult<SiwcStatus>>;
    revokeSession(sessionId: string): Promise<RemoteResult<SiwcStatus>>;
    setBackgroundAllowed(allowed: boolean): Promise<RemoteResult<SiwcStatus>>;
}
export interface ClientSnapshot {
    status?: SiwcStatus;
    pending?: string;
    statusPending?: boolean;
    quotaPending?: boolean;
    modelsPending?: boolean;
    quotaError?: string;
    modelsError?: string;
    error?: string;
}
type StatusAction = Exclude<keyof RemoteFace, 'queryDiagnostics'>;
/** Settings and conversation controls consume one public Host snapshot. */
export declare class SiwcController {
    private readonly remote;
    private snapshot;
    private readonly listeners;
    private timer?;
    private disposed;
    private quotaWatchers;
    private stopQuotaWatch?;
    private quotaWatchKey?;
    private quotaRequestedAt?;
    private mutationGeneration;
    private modelsRevision;
    private quotaRevision;
    private readonly reads;
    constructor(remote: RemoteFace);
    getSnapshot: () => ClientSnapshot;
    subscribe: (listener: () => void) => (() => void);
    watchQuota(): () => void;
    queryDiagnostics(filter: DiagnosticsFilter): Promise<DiagnosticsSnapshot>;
    run(action: StatusAction, value?: string | boolean | ContextWindowSetting | QuotaLinkSetting | CacheSettings): Promise<void>;
    private read;
    private applyRead;
    private schedulePoll;
    dispose(): void;
    private startQuotaWatch;
    private quotaIdentity;
    private quotaWatchIdentity;
    private invoke;
    private update;
}
export {};
