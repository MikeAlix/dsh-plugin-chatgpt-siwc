import type { ProviderConnection } from './adapter.js';
import type { AttemptBudget } from './transport/types.js';
export declare function authenticatedFetch(fetcher: typeof fetch, renew: (signal?: AbortSignal, rejectedAccessToken?: string) => Promise<ProviderConnection>, connectionId: string, input: string | URL | Request, init?: RequestInit, budget?: AttemptBudget): Promise<Response>;
