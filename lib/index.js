import { DiagnosticsStore } from './diagnostics/store.js';
import { QuotaService } from './quota/service.js';
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import { SessionId } from '@deepseek-ai/dsh-session';
import { resolveImageAttachmentAccess } from '@deepseek-ai/dsh-llm';
import { SiwcAuth } from './auth/index.js';
import { Controller } from './api/controller.js';
import { ConnectionStore } from './storage/state.js';
import { TYPERT } from './remote.js';
import { confirmedResponses } from './provider/durability.js';
export default class ChatGPTSiwc extends TypertRemoteService {
    static inject = ['llm', 'credentials', 'typert', 'sessions', 'attachments', 'profileContext'];
    controller;
    constructor(ctx) {
        super(ctx, 'chatgptSiwc');
        const auth = new SiwcAuth();
        const store = new ConnectionStore(ctx.credentials, ctx.profileContext.dir, auth);
        this.controller = new Controller(store, id => ctx.sessions.get(SessionId(id))?.header, async (block, signal) => {
            const image = await ctx.attachments.readImage(block.attachment, signal);
            return `data:${image.ref.mediaType};base64,${Buffer.from(image.data).toString('base64')}`;
        }, auth, undefined, ref => resolveImageAttachmentAccess(ctx.attachments, hostPath => ctx.get('fs')?.processPathFromHostPath(hostPath), ref), {
            sessionScope: ctx.profileContext.dir,
            confirmedResponses: (options, context, observe) => confirmedResponses(ctx.sessions, options, context, observe),
        }, new QuotaService(store, ctx.profileContext.dir), new DiagnosticsStore(ctx.profileContext.dir));
        ctx.typert.register(TYPERT);
        ctx.llm.registerAdapter(['chatgpt-siwc'], this.controller.adapter);
        ctx.effect(() => () => this.controller.dispose());
    }
    linkCodexQuota(setting) { return this.controller.linkCodexQuota(setting); }
    unlinkCodexQuota(accountId) { return this.controller.unlinkCodexQuota(accountId); }
    refreshQuota() { return this.controller.refreshQuota(); }
    connectCodexQuota() { return this.controller.connectCodexQuota(); }
    cancelCodexQuota() { return this.controller.cancelCodexQuota(); }
    disconnectCodexQuota() { return this.controller.disconnectCodexQuota(); }
    addCodexQuota() { return this.controller.addCodexQuota(); }
    selectCodexQuota(id) { return this.controller.selectCodexQuota(id); }
    removeCodexQuota(id) { return this.controller.removeCodexQuota(id); }
    setContextWindow(setting) { return this.controller.setContextWindow(setting); }
    setCacheSettings(settings) { return this.controller.setCacheSettings(settings); }
    queryDiagnostics(filter) { return this.controller.queryDiagnostics(filter); }
    status() { return this.controller.status(); }
    addAccount() { return this.controller.addAccount(); }
    switchAccount(accountId) { return this.controller.switchAccount(accountId); }
    removeAccount(accountId) { return this.controller.removeAccount(accountId); }
    reauthorizeAccount(accountId) { return this.controller.reauthorizeAccount(accountId); }
    beginSignIn() { return this.controller.beginSignIn(); }
    cancelSignIn() { return this.controller.cancelSignIn(); }
    signOut() { return this.controller.signOut(); }
    refreshModels() { return this.controller.refreshModels(); }
    probeModel(modelId) { return this.controller.probeModel(modelId); }
    authorizeSession(sessionId) { return this.controller.authorizeSession(sessionId); }
    revokeSession(sessionId) { return this.controller.revokeSession(sessionId); }
    setBackgroundAllowed(allowed) { return this.controller.setBackgroundAllowed(allowed); }
}
