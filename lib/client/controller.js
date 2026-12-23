import { tr } from '../i18n.js';
const pendingField = { status: 'statusPending', refreshQuota: 'quotaPending', refreshModels: 'modelsPending' };
const errorField = { status: 'error', refreshQuota: 'quotaError', refreshModels: 'modelsError' };
/** Settings and conversation controls consume one public Host snapshot. */
export class SiwcController {
    remote;
    snapshot = {};
    listeners = new Set();
    timer;
    disposed = false;
    quotaWatchers = 0;
    stopQuotaWatch;
    quotaWatchKey;
    quotaRequestedAt;
    mutationGeneration = 0;
    modelsRevision = 0;
    quotaRevision = 0;
    reads = new Map();
    constructor(remote) {
        this.remote = remote;
    }
    getSnapshot = () => this.snapshot;
    subscribe = (listener) => {
        this.listeners.add(listener);
        return () => { this.listeners.delete(listener); };
    };
    watchQuota() {
        if (this.disposed)
            return () => { };
        if (this.quotaWatchers++ === 0)
            this.startQuotaWatch();
        let released = false;
        return () => {
            if (released || this.disposed)
                return;
            released = true;
            if (--this.quotaWatchers === 0) {
                this.stopQuotaWatch?.();
                this.stopQuotaWatch = undefined;
            }
        };
    }
    async queryDiagnostics(filter) {
        const result = await this.remote.queryDiagnostics(filter);
        if (!result.ok)
            throw new Error(result.error.message);
        return result.value;
    }
    async run(action, value) {
        if (action === 'status' || action === 'refreshQuota' || action === 'refreshModels')
            return this.read(action);
        if (this.disposed || this.snapshot.pending)
            return;
        this.mutationGeneration++;
        clearTimeout(this.timer);
        this.update({ ...this.snapshot, pending: action, error: undefined });
        try {
            const result = await this.invoke(action, value);
            if (this.disposed)
                return;
            if (result.ok) {
                this.modelsRevision++;
                this.quotaRevision++;
                this.update({ ...this.snapshot, status: result.value, pending: undefined });
            }
            else
                this.update({ ...this.snapshot, pending: undefined, error: result.error.message });
        }
        catch {
            if (!this.disposed)
                this.update({ ...this.snapshot, pending: undefined, error: tr('连接 DSH 服务失败，请重试。', 'Could not connect to the DSH service. Try again.', 'Не удалось подключиться к службе DSH. Повторите попытку.') });
        }
        this.schedulePoll();
    }
    read(action) {
        const existing = this.reads.get(action);
        if (existing)
            return existing;
        if (this.disposed || this.snapshot.pending)
            return Promise.resolve();
        const generation = this.mutationGeneration;
        const revisions = { models: this.modelsRevision, quota: this.quotaRevision,
            quotaSource: this.snapshot.status && this.quotaWatchIdentity(this.snapshot.status) };
        const task = Promise.resolve().then(async () => {
            try {
                const result = await this.invoke(action);
                if (this.disposed || generation !== this.mutationGeneration)
                    return;
                if (result.ok)
                    this.applyRead(action, result.value, revisions);
                else
                    this.update({ ...this.snapshot, [errorField[action]]: result.error.message });
            }
            catch {
                if (!this.disposed && generation === this.mutationGeneration) {
                    this.update({ ...this.snapshot, [errorField[action]]: tr('连接 DSH 服务失败，请重试。', 'Could not connect to the DSH service. Try again.', 'Не удалось подключиться к службе DSH. Повторите попытку.') });
                }
            }
            finally {
                this.reads.delete(action);
                if (!this.disposed) {
                    this.update({ ...this.snapshot, [pendingField[action]]: false });
                    this.schedulePoll();
                }
            }
        });
        this.reads.set(action, task);
        if (action === 'refreshQuota' && this.snapshot.status) {
            this.quotaWatchKey = this.quotaWatchIdentity(this.snapshot.status);
            this.quotaRequestedAt = Date.now();
        }
        this.update({ ...this.snapshot, [pendingField[action]]: true, [errorField[action]]: undefined });
        return task;
    }
    applyRead(action, result, revisions) {
        let status = result;
        const current = this.snapshot.status;
        const sameAccount = current && this.quotaIdentity(current) === this.quotaIdentity(result);
        if (current && action !== 'status' && !sameAccount)
            return;
        if (current && action === 'refreshQuota' && revisions.quotaSource !== undefined
            && this.quotaWatchIdentity(current) !== revisions.quotaSource)
            return;
        if (current && action === 'refreshQuota') {
            status = { ...current, quota: result.quota };
            this.quotaRevision++;
        }
        else if (current && action === 'refreshModels') {
            status = { ...current, models: result.models, availability: result.availability, error: result.error };
            this.modelsRevision++;
        }
        else if (current && sameAccount) {
            if (this.quotaRevision !== revisions.quota)
                status = { ...status, quota: current.quota };
            if (this.modelsRevision !== revisions.models)
                status = { ...status, models: current.models, availability: current.availability, error: current.error };
        }
        this.update({ ...this.snapshot, status });
    }
    schedulePoll() {
        clearTimeout(this.timer);
        if ((this.snapshot.status?.signingIn || quotaConnecting(this.snapshot.status)) && !this.disposed) {
            this.timer = setTimeout(() => { void this.run('status'); }, 1_500);
        }
    }
    dispose() {
        this.disposed = true;
        clearTimeout(this.timer);
        this.stopQuotaWatch?.();
        this.stopQuotaWatch = undefined;
        this.quotaWatchers = 0;
        this.listeners.clear();
    }
    startQuotaWatch() {
        const refresh = () => {
            const { status, pending, quotaPending } = this.snapshot;
            if (!status || pending || quotaPending || status.signingIn || status.quota?.codex.state === 'connecting')
                return;
            if (typeof document !== 'undefined' && document.visibilityState !== 'visible')
                return;
            const sameSource = this.quotaWatchKey === this.quotaWatchIdentity(status);
            if (sameSource && this.quotaRequestedAt !== undefined && Date.now() - this.quotaRequestedAt < 60_000)
                return;
            void this.run('refreshQuota');
        };
        const unsubscribe = this.subscribe(refresh);
        const interval = setInterval(refresh, 60_000);
        if (typeof document !== 'undefined')
            document.addEventListener('visibilitychange', refresh);
        if (typeof window !== 'undefined')
            window.addEventListener('focus', refresh);
        this.stopQuotaWatch = () => {
            unsubscribe();
            clearInterval(interval);
            if (typeof document !== 'undefined')
                document.removeEventListener('visibilitychange', refresh);
            if (typeof window !== 'undefined')
                window.removeEventListener('focus', refresh);
        };
        refresh();
    }
    quotaIdentity(status) {
        return `${status.activeAccountId ?? 'signed-out'}:${status.authenticated}`;
    }
    quotaWatchIdentity(status) {
        return `${this.quotaIdentity(status)}:${status.quota?.selectedAccountId ?? ''}:${status.quota?.codex.sourceKey ?? ''}`;
    }
    invoke(action, value) {
        if (action === 'setContextWindow') {
            if (!value || typeof value !== 'object' || !('contextWindow' in value))
                throw new Error(tr('上下文窗口设置格式错误。', 'Invalid context window setting format.', 'Неверный формат настройки окна контекста.'));
            return this.remote.setContextWindow(value);
        }
        if (action === 'setCacheSettings') {
            if (!value || typeof value !== 'object')
                throw new Error(tr('缓存增强设置格式错误。', 'Invalid cache enhancement settings format.', 'Неверный формат дополнительных настроек кеша.'));
            return this.remote.setCacheSettings(value);
        }
        if (action === 'linkCodexQuota') {
            if (!value || typeof value !== 'object' || !('sourceKey' in value))
                throw new Error(tr('额度关联格式错误。', 'Invalid quota link format.', 'Неверный формат привязки квоты.'));
            return this.remote.linkCodexQuota(value);
        }
        if (action === 'setBackgroundAllowed')
            return this.remote[action](value === true);
        if (action === 'probeModel' || action === 'authorizeSession' || action === 'revokeSession' || action === 'switchAccount' || action === 'removeAccount' || action === 'reauthorizeAccount' || action === 'unlinkCodexQuota' || action === 'selectCodexQuota' || action === 'removeCodexQuota') {
            return this.remote[action](String(value ?? ''));
        }
        return this.remote[action]();
    }
    update(snapshot) {
        this.snapshot = snapshot;
        for (const listener of this.listeners)
            listener();
    }
}
function quotaConnecting(status) {
    const quota = status?.quota;
    return quota?.codex.state === 'connecting' || quota?.accounts?.some(account => account.state === 'connecting') === true;
}
