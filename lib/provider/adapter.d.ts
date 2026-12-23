import type { CacheSettings } from '../storage/state.js';
import type { RequestDiagnostics } from '../diagnostics/requests.js';
import type { RequestCategory } from '../diagnostics/types.js';
import { LlmAdapter, type GenerateOptions, type LlmModelInfo, type LlmResolvedModelInfo, type StreamChunk, type TokenUsage, type ImageAttachmentAccessResolver } from '@deepseek-ai/dsh-llm';
import { CapabilityRegistry, type CapabilityStatus, type ProviderCapability } from './capabilities.js';
import { type CatalogModel } from './catalog.js';
import { ProviderError } from './errors.js';
import { type RequestEnhancements, type ResolveImage } from './request.js';
import type { DurabilityDiagnostic } from './durability.js';
import type { ReplayContext } from './replay.js';
import { type SocketFactory } from './transport/index.js';
export interface ProviderConnection {
    id: string;
    accountId?: string;
    grantEpoch?: number;
    activeGeneration?: number;
    credentialGeneration?: number;
    replayScope?: string;
    legacyConnectionId?: string;
    accessToken: string;
    signal?: AbortSignal;
    cacheSettings?: CacheSettings;
}
export interface ProviderDependencies {
    diagnostics?: RequestDiagnostics;
    diagnosticCategory?: RequestCategory;
    connection(signal?: AbortSignal, rejectedAccessToken?: string): Promise<ProviderConnection>;
    authorize(options: GenerateOptions, connection: ProviderConnection): Promise<void>;
    image?: ResolveImage;
    imageAccess?: ImageAttachmentAccessResolver;
    contextWindow?(connection: ProviderConnection, model: CatalogModel): Promise<number | undefined>;
    sessionKind?(options: GenerateOptions): 'conversation' | 'subagent' | 'other';
    onUsage?(usage: TokenUsage, connection: ProviderConnection): void;
    onSuccess?(connection: ProviderConnection): void;
    onError?(error: ProviderError, connection: ProviderConnection): void;
    enhancements?: RequestEnhancements | ((options: GenerateOptions, connection: ProviderConnection) => RequestEnhancements | undefined);
    capabilities?: CapabilityRegistry;
    onCapability?(model: string, capability: ProviderCapability, status: CapabilityStatus, connection: ProviderConnection): void | Promise<void>;
    fetch?: typeof fetch;
    sessionScope?: string;
    confirmedResponses?(options: GenerateOptions, context: ReplayContext, observe?: (value: DurabilityDiagnostic) => void): Promise<ReadonlySet<string>>;
    websocket?: boolean;
    socketFactory?: SocketFactory;
}
export declare class ChatGPTSiwcAdapter extends LlmAdapter {
    private readonly dependencies;
    private catalogs;
    private fetcher;
    private readonly transport;
    readonly capabilities: CapabilityRegistry;
    constructor(dependencies: ProviderDependencies);
    providerInfo(provider: string): {
        id: string;
        name: string;
        description: string;
    };
    providerRetryPolicy(): import("@deepseek-ai/dsh-llm").ResolvedAlwaysRetryPolicy | Readonly<{
        retryableCodes: readonly string[];
        mode: "normal";
        maxRetries: number;
        initialDelayMs: number;
        maxDelayMs: number;
        jitterRatio: number;
    }>;
    clearModels(): void;
    resetConnections(): void;
    notifyNetworkChange(): void;
    dispose(): void;
    refreshModels(signal?: AbortSignal): Promise<readonly CatalogModel[]>;
    listModels(_provider: string): Promise<readonly LlmModelInfo[]>;
    resolveModel(provider: string, model: string, signal?: AbortSignal): Promise<LlmResolvedModelInfo>;
    prepareCall(provider: string, model: string, signal?: AbortSignal): Promise<{
        model: LlmResolvedModelInfo;
        stream: (options: GenerateOptions) => AsyncGenerator<StreamChunk, any, any>;
    }>;
    stream(options: GenerateOptions): AsyncGenerator<StreamChunk>;
    private catalog;
    private resolve;
    private resolveActiveConnection;
    private filterEnhancements;
    private streamConnection;
    private inspectTerminalEvent;
    private observeEvents;
    private http;
    private httpEvents;
}
