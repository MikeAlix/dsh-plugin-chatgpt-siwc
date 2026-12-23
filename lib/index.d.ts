import type { DiagnosticsFilter } from './diagnostics/types.js';
import type { CacheSettings, ContextWindowSetting, QuotaLinkSetting } from './api/types.js';
import type { Context } from '@deepseek-ai/cordis';
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
declare module '@deepseek-ai/cordis' {
    interface Context {
        chatgptSiwc: ChatGPTSiwc;
    }
}
export default class ChatGPTSiwc extends TypertRemoteService {
    static inject: string[];
    private readonly controller;
    constructor(ctx: Context);
    linkCodexQuota(setting: QuotaLinkSetting): Promise<import("./api/types.js").SiwcStatus>;
    unlinkCodexQuota(accountId: string): Promise<import("./api/types.js").SiwcStatus>;
    refreshQuota(): Promise<import("./api/types.js").SiwcStatus>;
    connectCodexQuota(): Promise<import("./api/types.js").SiwcStatus>;
    cancelCodexQuota(): Promise<import("./api/types.js").SiwcStatus>;
    disconnectCodexQuota(): Promise<import("./api/types.js").SiwcStatus>;
    addCodexQuota(): Promise<import("./api/types.js").SiwcStatus>;
    selectCodexQuota(id: string): Promise<import("./api/types.js").SiwcStatus>;
    removeCodexQuota(id: string): Promise<import("./api/types.js").SiwcStatus>;
    setContextWindow(setting: ContextWindowSetting): Promise<import("./api/types.js").SiwcStatus>;
    setCacheSettings(settings: CacheSettings): Promise<import("./api/types.js").SiwcStatus>;
    queryDiagnostics(filter: DiagnosticsFilter): Promise<import("./diagnostics/types.js").DiagnosticsSnapshot>;
    status(): Promise<import("./api/types.js").SiwcStatus>;
    addAccount(): Promise<import("./api/types.js").SiwcStatus>;
    switchAccount(accountId: string): Promise<import("./api/types.js").SiwcStatus>;
    removeAccount(accountId: string): Promise<import("./api/types.js").SiwcStatus>;
    reauthorizeAccount(accountId: string): Promise<import("./api/types.js").SiwcStatus>;
    beginSignIn(): Promise<import("./api/types.js").SiwcStatus>;
    cancelSignIn(): Promise<import("./api/types.js").SiwcStatus>;
    signOut(): Promise<import("./api/types.js").SiwcStatus>;
    refreshModels(): Promise<import("./api/types.js").SiwcStatus>;
    probeModel(modelId: string): Promise<import("./api/types.js").SiwcStatus>;
    authorizeSession(sessionId: string): Promise<import("./api/types.js").SiwcStatus>;
    revokeSession(sessionId: string): Promise<import("./api/types.js").SiwcStatus>;
    setBackgroundAllowed(allowed: boolean): Promise<import("./api/types.js").SiwcStatus>;
}
