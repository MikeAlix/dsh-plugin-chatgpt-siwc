import { type JWTPayload } from 'jose';
import { type Credential, type Registration } from './types.js';
interface Discovery {
    issuer: string;
    authorization_endpoint: string;
    token_endpoint: string;
    jwks_uri: string;
    revocation_endpoint?: string;
}
export interface TokenSet {
    access_token: string;
    refresh_token?: string;
    id_token?: string;
    token_type: string;
    expires_in: number;
    scope?: string;
    earliest_refresh_at?: number | string;
}
type Fetch = typeof globalThis.fetch;
export declare class AuthProtocol {
    private readonly transport;
    constructor(transport?: Fetch);
    discovery(signal?: AbortSignal): Promise<Discovery>;
    exchange(fields: Record<string, string>, signal?: AbortSignal): Promise<TokenSet>;
    identity(idToken: string, clientId: string, nonce?: string, signal?: AbortSignal): Promise<JWTPayload>;
    revoke(credential: Credential, signal?: AbortSignal): Promise<void>;
    private request;
    private json;
}
export declare function credentials(token: TokenSet, identity: JWTPayload, registration: Registration, previous?: Credential): Credential;
export {};
