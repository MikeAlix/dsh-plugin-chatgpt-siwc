interface LoopbackOptions {
    timeoutMs?: number;
    signal?: AbortSignal;
}
/** Keeps timeout and cancellation active until token validation has finished. */
export declare function startLoopback<T>(state: string, complete: (query: URLSearchParams, redirectUri: string, signal: AbortSignal) => Promise<T>, options: LoopbackOptions): Promise<{
    redirectUri: string;
    completion: Promise<T>;
    cancel(): void;
}>;
export {};
