export interface CodexRpcOptions {
    binary?: string;
    args?: readonly string[];
    timeoutMs?: number;
}
export declare class CodexRpcError extends Error {
    readonly code: 'unavailable' | 'timeout' | 'closed' | 'protocol' | 'remote_error';
    readonly rpcCode?: number | undefined;
    constructor(code: 'unavailable' | 'timeout' | 'closed' | 'protocol' | 'remote_error', rpcCode?: number | undefined);
}
type Notification = (method: string, params: unknown) => void;
/** Owns one isolated Codex process and exposes only account/limit operations. */
export declare class CodexRpc {
    private readonly process;
    private readonly timeoutMs;
    private sequence;
    private buffer;
    private stopped;
    private readonly pending;
    private readonly listeners;
    private readonly closeListeners;
    private readonly exited;
    private closing?;
    private constructor();
    static start(home: string, options?: CodexRpcOptions): Promise<CodexRpc>;
    request(method: string, params?: unknown): Promise<unknown>;
    onNotification(listener: Notification): () => void;
    /** Closed instances notify newly registered listeners in the next microtask. */
    onClose(listener: () => void): () => void;
    close(): Promise<void>;
    private stop;
    private write;
    private receive;
    private dispatch;
    private fail;
}
export {};
