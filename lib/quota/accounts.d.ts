export interface QuotaAccountRecord {
    id: string;
    sourceKey?: string;
}
export declare function quotaHome(profileDir: string, id: string): string;
/** Stores local slot identifiers and stable anonymous quota-source hashes. */
export declare class QuotaAccounts {
    private readonly profileDir;
    private readonly filename;
    private queue;
    constructor(profileDir: string);
    read(): Promise<QuotaAccountRecord[]>;
    add(id?: string): Promise<string>;
    setSource(id: string, sourceKey?: string): Promise<void>;
    clearSource(id: string, sourceKey: string): Promise<void>;
    remove(id: string): Promise<void>;
    private change;
}
