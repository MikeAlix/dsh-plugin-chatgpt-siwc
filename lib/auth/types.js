export const ISSUER = 'https://auth.openai.com';
export const RESOURCE = 'https://api.openai.com/v1';
export const SCOPES = 'openid profile email offline_access resource.invoke chatgpt.tokens.use.direct';
export class AuthError extends Error {
    code;
    status;
    issuedClientId;
    constructor(code, message, status, issuedClientId) {
        super(message);
        this.code = code;
        this.status = status;
        this.issuedClientId = issuedClientId;
        this.name = 'AuthError';
    }
}
