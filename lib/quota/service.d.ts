import { ConnectionStore } from '../storage/state.js';
import type { CodexQuotaView, QuotaDependencies, QuotaView } from './connection.js';
export type { CodexQuotaView, QuotaView } from './connection.js';
export interface CodexQuotaAccountView extends CodexQuotaView {
    id: string;
}
export interface QuotaStatus {
    codex: CodexQuotaView;
    accounts?: CodexQuotaAccountView[];
    selectedAccountId?: string;
    current?: QuotaView & {
        source: 'linked-codex';
    };
}
/** Manages isolated Codex quota logins and user-confirmed chat account associations. */
export declare class QuotaService {
    private readonly store;
    private readonly profileDir;
    private readonly dependencies;
    private readonly links;
    private readonly accounts;
    private readonly connections;
    private selectedId?;
    private initialized?;
    private pending?;
    private accountQueue;
    private disposed;
    private closing?;
    constructor(store: ConnectionStore, profileDir: string, dependencies?: QuotaDependencies);
    status(accountId?: string): QuotaStatus;
    clear(accountId: string): Promise<void>;
    refresh(): Promise<void>;
    private initialize;
    private serializeAccounts;
    private addConnection;
    private reconcile;
    private selected;
    connectCodex(): Promise<void>;
    addCodex(): Promise<void>;
    selectCodex(id: string): Promise<void>;
    cancelCodex(): Promise<void>;
    disconnectCodex(): Promise<void>;
    removeCodex(id: string): Promise<void>;
    linkCodex(accountId: string, sourceKey: string): Promise<void>;
    unlinkCodex(accountId: string): Promise<void>;
    dispose(): Promise<void>;
    private close;
}
