import { type Credential, type SignInOptions, type SignInAttempt } from './types.js';
export * from './types.js';
export declare class SiwcAuth {
    private readonly protocol;
    constructor(transport?: typeof globalThis.fetch);
    beginSignIn(options: SignInOptions): Promise<SignInAttempt>;
    refresh(credential: Credential, signal?: AbortSignal): Promise<Credential>;
    revoke(credential: Credential, signal?: AbortSignal): Promise<void>;
    private complete;
}
