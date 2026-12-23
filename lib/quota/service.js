import { QuotaAccounts, quotaHome } from './accounts.js';
import { QuotaConnection } from './connection.js';
import { QuotaLinks } from './links.js';
/** Manages isolated Codex quota logins and user-confirmed chat account associations. */
export class QuotaService {
    store;
    profileDir;
    dependencies;
    links;
    accounts;
    connections = new Map();
    selectedId;
    initialized;
    pending;
    accountQueue = Promise.resolve();
    disposed = false;
    closing;
    constructor(store, profileDir, dependencies = {}) {
        this.store = store;
        this.profileDir = profileDir;
        this.dependencies = dependencies;
        this.links = new QuotaLinks(profileDir);
        this.accounts = new QuotaAccounts(profileDir);
    }
    status(accountId) {
        const accounts = [...this.connections.values()].map(connection => {
            const view = connection.status();
            return { id: connection.id, ...view,
                linkedToCurrent: Boolean(accountId && view.sourceKey && this.links.matches(accountId, view.sourceKey)) };
        });
        const selected = accounts.find(account => account.id === this.selectedId);
        const codex = selected ?? { state: 'disconnected', linkedToCurrent: false };
        const linked = accounts.find(account => account.linkedToCurrent);
        const current = linked ? {
            source: 'linked-codex',
            state: linked.state === 'ready' ? 'ready' : 'unavailable',
            ...(linked.snapshot ? { snapshot: linked.snapshot } : {}),
            ...(linked.error ? { error: linked.error } : {}),
        } : undefined;
        return { codex, accounts, ...(this.selectedId ? { selectedAccountId: this.selectedId } : {}),
            ...(current ? { current } : {}) };
    }
    clear(accountId) { return this.links.unlink(accountId); }
    async refresh() {
        if (this.disposed)
            return;
        if (this.pending)
            return this.pending;
        this.pending = (async () => {
            await this.initialize();
            await this.reconcile();
            await this.links.reload();
            await Promise.all([...this.connections.values()].map(connection => connection.refresh()));
        })().finally(() => { this.pending = undefined; });
        return this.pending;
    }
    initialize() {
        if (!this.initialized) {
            this.initialized = this.links.load().then(() => this.reconcile())
                .catch(error => { this.initialized = undefined; throw error; });
        }
        return this.initialized;
    }
    serializeAccounts(action) {
        const next = this.accountQueue.then(action, action);
        this.accountQueue = next.then(() => { }, () => { });
        return next;
    }
    addConnection(id, knownSource) {
        const existing = this.connections.get(id);
        if (existing)
            return existing;
        const connection = new QuotaConnection(id, quotaHome(this.profileDir, id), this.dependencies, {
            clear: async (source) => {
                await this.links.clearSource(source);
                await this.accounts.clearSource(id, source);
            },
            remember: (source, persistent) => this.accounts.setSource(id, persistent ? source : undefined),
            available: source => ![...this.connections.values()].some(other => other !== connection && other.status().sourceKey === source),
        }, knownSource);
        this.connections.set(id, connection);
        return connection;
    }
    reconcile() {
        return this.serializeAccounts(async () => {
            const accounts = await this.accounts.read();
            const ids = accounts.map(account => account.id);
            for (const account of accounts) {
                const legacySource = ids.length === 1 && account.id === 'legacy' ? this.links.singlePersistentSource() : undefined;
                this.addConnection(account.id, account.sourceKey ?? legacySource);
            }
            for (const [id, connection] of this.connections) {
                if (ids.includes(id))
                    continue;
                this.connections.delete(id);
                await connection.dispose();
            }
            if (!this.selectedId || !this.connections.has(this.selectedId))
                this.selectedId = ids[0];
        });
    }
    async selected(create = false) {
        await this.initialize();
        if (this.disposed)
            throw new Error('额度连接已关闭。');
        if (!this.selectedId && create) {
            await this.serializeAccounts(async () => {
                if (!this.selectedId) {
                    this.selectedId = await this.accounts.add('legacy');
                    this.addConnection(this.selectedId);
                }
            });
        }
        const connection = this.selectedId && this.connections.get(this.selectedId);
        if (!connection)
            throw new Error('请选择额度账号。');
        return connection;
    }
    async connectCodex() { await (await this.selected(true)).connect(); }
    async addCodex() {
        await this.initialize();
        if (this.disposed)
            throw new Error('额度连接已关闭。');
        const connection = await this.serializeAccounts(async () => {
            const id = await this.accounts.add();
            this.selectedId = id;
            return this.addConnection(id);
        });
        await connection.connect();
    }
    async selectCodex(id) {
        await this.initialize();
        if (this.disposed || !this.connections.has(id))
            throw new Error('额度账号不存在，请刷新后重试。');
        this.selectedId = id;
    }
    async cancelCodex() { await (await this.selected()).cancel(); }
    async disconnectCodex() { await (await this.selected()).disconnect(); }
    async removeCodex(id) {
        await this.initialize();
        if (this.disposed)
            throw new Error('额度连接已关闭。');
        await this.serializeAccounts(async () => {
            const connection = this.connections.get(id);
            if (!connection)
                throw new Error('额度账号不存在，请刷新后重试。');
            if (!await connection.disconnect())
                throw new Error('Codex 额度连接退出失败，请重试。');
            await this.accounts.remove(id);
            this.connections.delete(id);
            await connection.dispose();
            if (this.selectedId === id)
                this.selectedId = this.connections.keys().next().value;
        });
    }
    async linkCodex(accountId, sourceKey) {
        const connection = await this.selected();
        const state = await this.store.read();
        if (state.accountId !== accountId || !state.credential)
            throw new Error('聊天账号已变化，请重新确认关联。');
        const view = connection.status();
        if (view.state !== 'ready' || !view.snapshot || view.sourceKey !== sourceKey)
            throw new Error('额度连接已变化，请刷新后重新确认。');
        const generation = connection.revision;
        await this.links.bind(accountId, sourceKey, view.persistentLink === true);
        const current = await this.store.read();
        if (this.disposed || this.connections.get(connection.id) !== connection || this.selectedId !== connection.id ||
            generation !== connection.revision || sourceKey !== connection.status().sourceKey ||
            current.accountId !== accountId || !current.credential) {
            await this.links.unlinkMatching(accountId, sourceKey);
            throw new Error('账号或额度连接已变化，请重新确认关联。');
        }
    }
    async unlinkCodex(accountId) { await this.links.unlink(accountId); }
    dispose() {
        return this.closing ??= this.close();
    }
    async close() {
        this.disposed = true;
        await this.initialized?.catch(() => { });
        await this.accountQueue;
        await Promise.all([...this.connections.values()].map(connection => connection.dispose()));
        await this.pending;
    }
}
