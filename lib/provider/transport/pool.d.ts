import WebSocket from 'ws';
import type { ConnectionCause, ConnectionDiagnostic, Session, SessionKind } from './types.js';
/** Borrowed sockets never enter the idle cache or get shared by active calls. */
export declare class SessionPool {
    private readonly maxIdle;
    private readonly idleMs?;
    private readonly maxAgeMs;
    private readonly hardLimitMs;
    private readonly sessions;
    private readonly removals;
    private readonly latestGeneration;
    private readonly timer?;
    private closed;
    private historyEvicted;
    private useOrder;
    private socketSequence;
    private networkEpoch;
    constructor(maxIdle?: number, idleMs?: number | undefined, maxAgeMs?: number, hardLimitMs?: number);
    get currentNetworkEpoch(): number;
    socketAge(session: Session): {
        wallAge: number;
        monoAge: number;
        effectiveAge: number;
        skewed: boolean;
    } | undefined;
    checkRotation(session: Session): boolean;
    notifyNetworkChange(): void;
    acquire(key: string, group: string, connectionId: string, credential: string, sessionKind?: SessionKind, credentialGeneration?: number): Session;
    connection(session: Session): ConnectionDiagnostic;
    attachSocket(session: Session, socket: WebSocket): boolean;
    release(session: Session, keep: boolean, cause?: ConnectionCause): void;
    invalidate(connectionId?: string): void;
    dispose(): void;
    private dropSocket;
    private remove;
    private retainLatest;
    private prune;
}
