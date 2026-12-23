import type { CapabilityEntry, CapabilityStatus } from '../storage/accounts.js';
export type { CapabilityEntry, CapabilityStatus };
export type ProviderCapability = 'prompt_cache_options' | 'configuration_update' | 'additional_tools';
export declare const CAPABILITY_PROJECTION_VERSION = 2;
export declare const PROVIDER_CAPABILITIES: readonly ProviderCapability[];
/** Only paths from the body sent on this attempt are eligible for capability attribution. */
export interface CapabilityProbe {
    capability: ProviderCapability;
    parameters: readonly string[];
}
/** Retain capability names and structural paths, never prompt content or tool schemas. */
export declare function requestCapabilityProbes(body: Record<string, unknown>): CapabilityProbe[];
export declare function isUnsupportedParameterError(error: unknown, capability?: ProviderCapability, probes?: readonly CapabilityProbe[]): boolean;
export declare class CapabilityRegistry {
    private readonly entries;
    private key;
    get(replayScope: string, model: string, capability: ProviderCapability, projectionVersion?: number): CapabilityEntry;
    status(replayScope: string, model: string, capability: ProviderCapability, projectionVersion?: number): CapabilityStatus;
    isSupported(replayScope: string, model: string, capability: ProviderCapability): boolean;
    isAllowed(replayScope: string, model: string, capability: ProviderCapability): boolean;
    record(replayScope: string, model: string, capability: ProviderCapability, status: CapabilityStatus, probedAt?: number, projectionVersion?: number): CapabilityEntry;
    recordError(replayScope: string, model: string, capability: ProviderCapability, error: unknown, probes?: readonly CapabilityProbe[], probedAt?: number, projectionVersion?: number): boolean;
    selectProbeCandidate(replayScope: string, model: string, candidates?: readonly ProviderCapability[]): ProviderCapability | undefined;
    hydrate(replayScope: string, capabilities?: Record<string, Record<string, CapabilityEntry>>): void;
    invalidateScope(replayScope: string): void;
    clear(): void;
}
