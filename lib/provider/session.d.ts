import type { GenerateOptions } from '@deepseek-ai/dsh-llm';
export declare function resolveReplayScope(scope: string, connection: {
    id: string;
    accountId?: string;
    grantEpoch?: number;
    replayScope?: string;
}): string;
/** Session identity survives process/token renewal and A→B→A switches; independent one-shots never share a lane. */
export declare function requestSessionId(scope: string, replayScopeOrConnectionId: string, options: GenerateOptions): string;
