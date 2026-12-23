import WebSocket from 'ws';
import { LlmError } from '@deepseek-ai/dsh-llm';
import type { DisconnectDiagnostic, WireEvent } from './types.js';
export declare class SocketInterrupted extends LlmError {
    readonly disconnect?: DisconnectDiagnostic | undefined;
    constructor(disconnect?: DisconnectDiagnostic | undefined);
}
export declare function protectSocket(socket: WebSocket): WebSocket;
export declare function probeSocket(socket: WebSocket, timeoutMs: number, signal?: AbortSignal): Promise<boolean>;
export declare function startHeartbeat(socket: WebSocket, intervalMs: number, pongTimeoutMs: number, onUnhealthy: () => void): () => void;
export declare function connectSocket(headers: Record<string, string>, signal?: AbortSignal): Promise<WebSocket>;
/** Listeners are installed before send so the first event cannot be lost. */
export declare function socketEvents(socket: WebSocket, body: Record<string, unknown>, signal: AbortSignal | undefined, timeoutMs: number): AsyncGenerator<WireEvent>;
