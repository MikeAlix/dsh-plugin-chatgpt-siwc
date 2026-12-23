export function createAttemptBudget(overrides) {
    return {
        maxSends: 2,
        sendsUsed: 0,
        maxHandshakes: 2,
        handshakesUsed: 0,
        maxTokenRefreshes: 1,
        tokenRefreshesUsed: 0,
        maxPreviousResponseRecoveries: 1,
        previousResponseRecoveriesUsed: 0,
        attempt: 0,
        ...overrides,
    };
}
