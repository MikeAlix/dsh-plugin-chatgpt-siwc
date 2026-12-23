import type { QuotaSnapshot } from './types.js';
/** Only quota fields cross the Host boundary; service identity stays private. */
export declare function parseQuota(value: unknown): QuotaSnapshot;
