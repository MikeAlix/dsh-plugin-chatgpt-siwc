import { type CredentialProvider } from '@deepseek-ai/dsh-credentials';
import { SiwcAuth, type Credential, type Registration } from '../auth/index.js';
import { type CacheSettings, type CapabilityEntry, type CapabilityStatus, type StoredState, type Usage } from './accounts.js';
export type { CacheSettings, CapabilityEntry, CapabilityStatus, StoredState } from './accounts.js';
export interface PublicAccount {
    id: string;
    email?: string;
    authenticated: boolean;
    planEnabled: boolean;
}
export interface ConnectionValue {
    id: string;
    accountId: string;
    accessToken: string;
    grantEpoch: number;
    activeGeneration: number;
    credentialGeneration: number;
    replayScope: string;
    legacyConnectionId?: string;
    capabilities?: StoredState['capabilities'];
    cacheSettings?: CacheSettings;
}
export interface DiagnosticsSecretRecord {
    keyId: string;
    secret: Buffer;
    createdAt: number;
    expiresAt: number;
}
export declare function deriveReplayScope(profileScope: string, accountId: string, grantEpoch?: number): string;
export declare function connectionId(state: StoredState): string;
/** Every mutation uses DSH's cross-process read/modify/write transaction. */
export declare class ConnectionStore {
    private readonly provider;
    private readonly auth;
    private readonly key;
    private readonly diagnosticsKey;
    readonly profileScope: string;
    constructor(provider: Pick<CredentialProvider, 'readRecord' | 'modifyRecord'>, profileDir: string, auth: Pick<SiwcAuth, 'refresh' | 'revoke'>);
    hostId(): Promise<string>;
    diagnosticsSecret(now?: number, ttlMsOrProfileKey?: number | string, forceRotate?: boolean): Promise<DiagnosticsSecretRecord>;
    private readAccounts;
    private modify;
    read(): Promise<StoredState>;
    update(mutate: (state: StoredState) => void | Promise<void>): Promise<StoredState>;
    snapshot(): Promise<{
        state: StoredState;
        accounts: PublicAccount[];
    }>;
    accounts(): Promise<PublicAccount[]>;
    activeAccountId(): Promise<string | undefined>;
    switchAccount(id: string): Promise<void>;
    connect(value: Credential): Promise<void>;
    recordUsage(id: string, usage: Usage): Promise<void>;
    setCacheSettings(settings: CacheSettings): Promise<StoredState>;
    recordCapability(id: string, grantEpoch: number, model: string, capability: string, status: CapabilityStatus, projectionVersion?: number, probedAt?: number): Promise<void>;
    readCapability(id: string, grantEpoch: number, model: string, capability: string): Promise<CapabilityEntry | undefined>;
    removeAccount(id: string): Promise<boolean>;
    returningRegistration(id?: string): Promise<Registration | undefined>;
    connection(signal?: AbortSignal, rejectedAccessToken?: string): Promise<ConnectionValue>;
    private renewConnection;
    signOut(): Promise<boolean>;
}
