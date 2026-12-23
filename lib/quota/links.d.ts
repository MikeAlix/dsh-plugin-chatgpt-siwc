/** User-confirmed associations contain only anonymous registration and quota-source identifiers. */
export declare class QuotaLinks {
    private readonly filename;
    private persistent;
    private readonly ephemeral;
    private loading?;
    private queue;
    constructor(profileDir: string);
    load(): Promise<void>;
    reload(): Promise<void>;
    matches(accountId: string, sourceKey: string): boolean;
    singlePersistentSource(): string | undefined;
    bind(accountId: string, sourceKey: string, persistent: boolean): Promise<void>;
    unlink(accountId: string): Promise<void>;
    unlinkMatching(accountId: string, sourceKey: string): Promise<void>;
    clearSource(sourceKey: string): Promise<void>;
    clear(): Promise<void>;
    private change;
}
