import type { CredentialRecord } from '@deepseek-ai/dsh-credentials';
import { z } from 'zod';
export declare const registration: z.ZodObject<{
    issuer: z.ZodLiteral<"https://auth.openai.com">;
    subject: z.ZodString;
    issuedClientId: z.ZodString;
    hostId: z.ZodString;
    displayEmail: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const credential: z.ZodObject<{
    issuer: z.ZodLiteral<"https://auth.openai.com">;
    subject: z.ZodString;
    issuedClientId: z.ZodString;
    hostId: z.ZodString;
    displayEmail: z.ZodOptional<z.ZodString>;
    schemaVersion: z.ZodLiteral<1>;
    accessToken: z.ZodString;
    refreshToken: z.ZodOptional<z.ZodString>;
    idToken: z.ZodString;
    grantedScopes: z.ZodArray<z.ZodString>;
    receivedAt: z.ZodNumber;
    expiresAt: z.ZodNumber;
    earliestRefreshAt: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
declare const usage: z.ZodObject<{
    requests: z.ZodNumber;
    inputTokens: z.ZodNumber;
    outputTokens: z.ZodNumber;
    cachedTokens: z.ZodNumber;
    cacheWriteTokens: z.ZodOptional<z.ZodNumber>;
    cacheMeasuredInputTokens: z.ZodOptional<z.ZodNumber>;
    cacheMeasuredTokens: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const capabilityStatus: z.ZodEnum<{
    unknown: "unknown";
    supported: "supported";
    unsupported: "unsupported";
}>;
export declare const capabilityEntry: z.ZodObject<{
    status: z.ZodEnum<{
        unknown: "unknown";
        supported: "supported";
        unsupported: "unsupported";
    }>;
    probedAt: z.ZodNumber;
    projectionVersion: z.ZodNumber;
}, z.core.$strip>;
export declare const modelCapabilities: z.ZodRecord<z.ZodString, z.ZodObject<{
    status: z.ZodEnum<{
        unknown: "unknown";
        supported: "supported";
        unsupported: "unsupported";
    }>;
    probedAt: z.ZodNumber;
    projectionVersion: z.ZodNumber;
}, z.core.$strip>>;
export declare const cacheSettings: z.ZodObject<{
    ttl: z.ZodOptional<z.ZodEnum<{
        "30m": "30m";
        "12h": "12h";
    }>>;
    comparisonDiagnostics: z.ZodOptional<z.ZodBoolean>;
    configurationUpdate: z.ZodOptional<z.ZodBoolean>;
    toolAdditions: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
declare const preferences: z.ZodObject<{
    authorizedSessions: z.ZodArray<z.ZodString>;
    allowBackground: z.ZodBoolean;
    usage: z.ZodObject<{
        requests: z.ZodNumber;
        inputTokens: z.ZodNumber;
        outputTokens: z.ZodNumber;
        cachedTokens: z.ZodNumber;
        cacheWriteTokens: z.ZodOptional<z.ZodNumber>;
        cacheMeasuredInputTokens: z.ZodOptional<z.ZodNumber>;
        cacheMeasuredTokens: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    contextWindows: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodNumber>>;
    grantEpoch: z.ZodOptional<z.ZodNumber>;
    credentialGeneration: z.ZodOptional<z.ZodNumber>;
    legacyConnectionId: z.ZodOptional<z.ZodString>;
    capabilities: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodObject<{
        status: z.ZodEnum<{
            unknown: "unknown";
            supported: "supported";
            unsupported: "unsupported";
        }>;
        probedAt: z.ZodNumber;
        projectionVersion: z.ZodNumber;
    }, z.core.$strip>>>>;
    cacheSettings: z.ZodOptional<z.ZodObject<{
        ttl: z.ZodOptional<z.ZodEnum<{
            "30m": "30m";
            "12h": "12h";
        }>>;
        comparisonDiagnostics: z.ZodOptional<z.ZodBoolean>;
        configurationUpdate: z.ZodOptional<z.ZodBoolean>;
        toolAdditions: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
declare const account: z.ZodObject<{
    authorizedSessions: z.ZodArray<z.ZodString>;
    allowBackground: z.ZodBoolean;
    usage: z.ZodObject<{
        requests: z.ZodNumber;
        inputTokens: z.ZodNumber;
        outputTokens: z.ZodNumber;
        cachedTokens: z.ZodNumber;
        cacheWriteTokens: z.ZodOptional<z.ZodNumber>;
        cacheMeasuredInputTokens: z.ZodOptional<z.ZodNumber>;
        cacheMeasuredTokens: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    contextWindows: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodNumber>>;
    grantEpoch: z.ZodOptional<z.ZodNumber>;
    credentialGeneration: z.ZodOptional<z.ZodNumber>;
    legacyConnectionId: z.ZodOptional<z.ZodString>;
    capabilities: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodObject<{
        status: z.ZodEnum<{
            unknown: "unknown";
            supported: "supported";
            unsupported: "unsupported";
        }>;
        probedAt: z.ZodNumber;
        projectionVersion: z.ZodNumber;
    }, z.core.$strip>>>>;
    cacheSettings: z.ZodOptional<z.ZodObject<{
        ttl: z.ZodOptional<z.ZodEnum<{
            "30m": "30m";
            "12h": "12h";
        }>>;
        comparisonDiagnostics: z.ZodOptional<z.ZodBoolean>;
        configurationUpdate: z.ZodOptional<z.ZodBoolean>;
        toolAdditions: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    id: z.ZodString;
    registration: z.ZodOptional<z.ZodObject<{
        issuer: z.ZodLiteral<"https://auth.openai.com">;
        subject: z.ZodString;
        issuedClientId: z.ZodString;
        hostId: z.ZodString;
        displayEmail: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    credential: z.ZodOptional<z.ZodObject<{
        issuer: z.ZodLiteral<"https://auth.openai.com">;
        subject: z.ZodString;
        issuedClientId: z.ZodString;
        hostId: z.ZodString;
        displayEmail: z.ZodOptional<z.ZodString>;
        schemaVersion: z.ZodLiteral<1>;
        accessToken: z.ZodString;
        refreshToken: z.ZodOptional<z.ZodString>;
        idToken: z.ZodString;
        grantedScopes: z.ZodArray<z.ZodString>;
        receivedAt: z.ZodNumber;
        expiresAt: z.ZodNumber;
        earliestRefreshAt: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
}, z.core.$strip>;
declare const legacy: z.ZodObject<{
    authorizedSessions: z.ZodArray<z.ZodString>;
    allowBackground: z.ZodBoolean;
    usage: z.ZodObject<{
        requests: z.ZodNumber;
        inputTokens: z.ZodNumber;
        outputTokens: z.ZodNumber;
        cachedTokens: z.ZodNumber;
        cacheWriteTokens: z.ZodOptional<z.ZodNumber>;
        cacheMeasuredInputTokens: z.ZodOptional<z.ZodNumber>;
        cacheMeasuredTokens: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    contextWindows: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodNumber>>;
    grantEpoch: z.ZodOptional<z.ZodNumber>;
    credentialGeneration: z.ZodOptional<z.ZodNumber>;
    legacyConnectionId: z.ZodOptional<z.ZodString>;
    capabilities: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodObject<{
        status: z.ZodEnum<{
            unknown: "unknown";
            supported: "supported";
            unsupported: "unsupported";
        }>;
        probedAt: z.ZodNumber;
        projectionVersion: z.ZodNumber;
    }, z.core.$strip>>>>;
    cacheSettings: z.ZodOptional<z.ZodObject<{
        ttl: z.ZodOptional<z.ZodEnum<{
            "30m": "30m";
            "12h": "12h";
        }>>;
        comparisonDiagnostics: z.ZodOptional<z.ZodBoolean>;
        configurationUpdate: z.ZodOptional<z.ZodBoolean>;
        toolAdditions: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    schemaVersion: z.ZodLiteral<1>;
    revision: z.ZodNumber;
    registration: z.ZodOptional<z.ZodObject<{
        issuer: z.ZodLiteral<"https://auth.openai.com">;
        subject: z.ZodString;
        issuedClientId: z.ZodString;
        hostId: z.ZodString;
        displayEmail: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    credential: z.ZodOptional<z.ZodObject<{
        issuer: z.ZodLiteral<"https://auth.openai.com">;
        subject: z.ZodString;
        issuedClientId: z.ZodString;
        hostId: z.ZodString;
        displayEmail: z.ZodOptional<z.ZodString>;
        schemaVersion: z.ZodLiteral<1>;
        accessToken: z.ZodString;
        refreshToken: z.ZodOptional<z.ZodString>;
        idToken: z.ZodString;
        grantedScopes: z.ZodArray<z.ZodString>;
        receivedAt: z.ZodNumber;
        expiresAt: z.ZodNumber;
        earliestRefreshAt: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
}, z.core.$strip>;
declare const schema: z.ZodObject<{
    schemaVersion: z.ZodLiteral<3>;
    revision: z.ZodNumber;
    activeAccountId: z.ZodOptional<z.ZodString>;
    accounts: z.ZodArray<z.ZodObject<{
        authorizedSessions: z.ZodArray<z.ZodString>;
        allowBackground: z.ZodBoolean;
        usage: z.ZodObject<{
            requests: z.ZodNumber;
            inputTokens: z.ZodNumber;
            outputTokens: z.ZodNumber;
            cachedTokens: z.ZodNumber;
            cacheWriteTokens: z.ZodOptional<z.ZodNumber>;
            cacheMeasuredInputTokens: z.ZodOptional<z.ZodNumber>;
            cacheMeasuredTokens: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>;
        contextWindows: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodNumber>>;
        grantEpoch: z.ZodOptional<z.ZodNumber>;
        credentialGeneration: z.ZodOptional<z.ZodNumber>;
        legacyConnectionId: z.ZodOptional<z.ZodString>;
        capabilities: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodObject<{
            status: z.ZodEnum<{
                unknown: "unknown";
                supported: "supported";
                unsupported: "unsupported";
            }>;
            probedAt: z.ZodNumber;
            projectionVersion: z.ZodNumber;
        }, z.core.$strip>>>>;
        cacheSettings: z.ZodOptional<z.ZodObject<{
            ttl: z.ZodOptional<z.ZodEnum<{
                "30m": "30m";
                "12h": "12h";
            }>>;
            comparisonDiagnostics: z.ZodOptional<z.ZodBoolean>;
            configurationUpdate: z.ZodOptional<z.ZodBoolean>;
            toolAdditions: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        id: z.ZodString;
        registration: z.ZodOptional<z.ZodObject<{
            issuer: z.ZodLiteral<"https://auth.openai.com">;
            subject: z.ZodString;
            issuedClientId: z.ZodString;
            hostId: z.ZodString;
            displayEmail: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        credential: z.ZodOptional<z.ZodObject<{
            issuer: z.ZodLiteral<"https://auth.openai.com">;
            subject: z.ZodString;
            issuedClientId: z.ZodString;
            hostId: z.ZodString;
            displayEmail: z.ZodOptional<z.ZodString>;
            schemaVersion: z.ZodLiteral<1>;
            accessToken: z.ZodString;
            refreshToken: z.ZodOptional<z.ZodString>;
            idToken: z.ZodString;
            grantedScopes: z.ZodArray<z.ZodString>;
            receivedAt: z.ZodNumber;
            expiresAt: z.ZodNumber;
            earliestRefreshAt: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    defaults: z.ZodObject<{
        authorizedSessions: z.ZodArray<z.ZodString>;
        allowBackground: z.ZodBoolean;
        usage: z.ZodObject<{
            requests: z.ZodNumber;
            inputTokens: z.ZodNumber;
            outputTokens: z.ZodNumber;
            cachedTokens: z.ZodNumber;
            cacheWriteTokens: z.ZodOptional<z.ZodNumber>;
            cacheMeasuredInputTokens: z.ZodOptional<z.ZodNumber>;
            cacheMeasuredTokens: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>;
        contextWindows: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodNumber>>;
        grantEpoch: z.ZodOptional<z.ZodNumber>;
        credentialGeneration: z.ZodOptional<z.ZodNumber>;
        legacyConnectionId: z.ZodOptional<z.ZodString>;
        capabilities: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodObject<{
            status: z.ZodEnum<{
                unknown: "unknown";
                supported: "supported";
                unsupported: "unsupported";
            }>;
            probedAt: z.ZodNumber;
            projectionVersion: z.ZodNumber;
        }, z.core.$strip>>>>;
        cacheSettings: z.ZodOptional<z.ZodObject<{
            ttl: z.ZodOptional<z.ZodEnum<{
                "30m": "30m";
                "12h": "12h";
            }>>;
            comparisonDiagnostics: z.ZodOptional<z.ZodBoolean>;
            configurationUpdate: z.ZodOptional<z.ZodBoolean>;
            toolAdditions: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type Account = z.infer<typeof account>;
export type AccountState = z.infer<typeof schema>;
export type StoredState = z.infer<typeof legacy> & {
    accountId?: string;
    activeGeneration: number;
};
export type Usage = z.infer<typeof usage>;
export type CapabilityStatus = z.infer<typeof capabilityStatus>;
export type CapabilityEntry = z.infer<typeof capabilityEntry>;
export type CacheSettings = z.infer<typeof cacheSettings>;
export declare function accountId(value: {
    issuer: string;
    subject: string;
    issuedClientId: string;
}): string;
export declare function stripUndefined<T>(value: T): T;
export declare function emptyPreferences(): z.infer<typeof preferences>;
export declare function project(state: AccountState): StoredState;
export declare function decode(record: CredentialRecord | undefined): AccountState;
export {};
