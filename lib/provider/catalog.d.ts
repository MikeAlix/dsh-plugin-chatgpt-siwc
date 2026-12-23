import { type CatalogModel } from './model-capabilities.js';
export type { CatalogModel } from './model-capabilities.js';
export declare function fetchCatalog(accessToken: string, signal?: AbortSignal, fetcher?: typeof fetch): Promise<CatalogModel[]>;
export declare function decodeCatalog(value: unknown): CatalogModel[];
