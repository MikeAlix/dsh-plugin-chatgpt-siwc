import type { TransportOptions, TransportRequest, WireEvent } from './types.js';
export { createAttemptBudget } from './types.js';
export type { AttemptBudget, TransportDecision, TransportOptions, TransportRequest, WireEvent, SocketFactory, ConnectionDiagnostic, ConnectionCause, DisconnectCause, DisconnectDiagnostic } from './types.js';
export declare class ResponsesTransport {
    private readonly options;
    private readonly pool;
    private readonly socketFactory;
    private readonly lifetime;
    private consecutiveFailures;
    private cooldownUntil;
    private probing;
    constructor(options: TransportOptions);
    dispose(): void;
    invalidate(connectionId?: string): void;
    notifyNetworkChange(): void;
    private recordCooldownFailure;
    stream(request: TransportRequest): AsyncGenerator<WireEvent>;
    private streamHttp;
    private remember;
}
