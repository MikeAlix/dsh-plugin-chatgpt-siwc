import { ProviderError } from './errors.js';
export const CAPABILITY_PROJECTION_VERSION = 2;
export const PROVIDER_CAPABILITIES = [
    'prompt_cache_options',
    'configuration_update',
    'additional_tools',
];
/** Retain capability names and structural paths, never prompt content or tool schemas. */
export function requestCapabilityProbes(body) {
    const probes = [];
    const options = body.prompt_cache_options;
    if (options && typeof options === 'object' && !Array.isArray(options)) {
        const fields = options;
        probes.push({
            capability: 'prompt_cache_options',
            parameters: ['prompt_cache_options', ...['mode', 'ttl', 'comparison_response_id']
                    .filter(field => fields[field] !== undefined).map(field => `prompt_cache_options.${field}`)],
        });
    }
    const input = Array.isArray(body.input) ? body.input : [];
    for (const capability of ['configuration_update', 'additional_tools']) {
        const parameters = [];
        input.forEach((item, index) => {
            if (!item || typeof item !== 'object' || Array.isArray(item) ||
                item.type !== capability)
                return;
            // An invalid nested tool schema or reasoning value does not reject the item type.
            parameters.push(`input.${index}`, `input.${index}.type`);
        });
        if (parameters.length)
            probes.push({ capability, parameters });
    }
    return probes;
}
const STRICT_PARAMETER_CODES = new Set([
    'unknown_parameter',
    'unsupported_parameter',
    'unsupported_value',
    'unrecognized_request_argument',
]);
export function isUnsupportedParameterError(error, capability, probes = []) {
    if (!error || typeof error !== 'object')
        return false;
    const raw = error;
    const code = typeof raw.providerCode === 'string' ? raw.providerCode : raw.code;
    const param = raw.param;
    const status = error instanceof ProviderError ? error.failure.status : raw.status;
    if (error instanceof ProviderError && (error.code === 'QUOTA' || error.code === 'AUTH'))
        return false;
    if (typeof status === 'number' && (status === 401 || status === 403 || status === 429 || status >= 500))
        return false;
    if (typeof code !== 'string' || !STRICT_PARAMETER_CODES.has(code) || typeof param !== 'string')
        return false;
    if (!capability)
        return true;
    const normalized = param.replace(/\[(\d+)\]/g, '.$1');
    return probes.some(probe => probe.capability === capability && probe.parameters.includes(normalized));
}
export class CapabilityRegistry {
    entries = new Map();
    key(replayScope, model, capability) {
        return `${replayScope}\0${model}\0${capability}`;
    }
    get(replayScope, model, capability, projectionVersion = CAPABILITY_PROJECTION_VERSION) {
        const saved = this.entries.get(this.key(replayScope, model, capability));
        if (saved && saved.projectionVersion === projectionVersion)
            return saved;
        return { status: 'unknown', probedAt: 0, projectionVersion };
    }
    status(replayScope, model, capability, projectionVersion = CAPABILITY_PROJECTION_VERSION) {
        return this.get(replayScope, model, capability, projectionVersion).status;
    }
    isSupported(replayScope, model, capability) {
        return this.status(replayScope, model, capability) === 'supported';
    }
    isAllowed(replayScope, model, capability) {
        return this.status(replayScope, model, capability) !== 'unsupported';
    }
    record(replayScope, model, capability, status, probedAt = Date.now(), projectionVersion = CAPABILITY_PROJECTION_VERSION) {
        const entry = { status, probedAt, projectionVersion };
        this.entries.set(this.key(replayScope, model, capability), entry);
        return entry;
    }
    recordError(replayScope, model, capability, error, probes = [], probedAt = Date.now(), projectionVersion = CAPABILITY_PROJECTION_VERSION) {
        if (!isUnsupportedParameterError(error, capability, probes))
            return false;
        this.record(replayScope, model, capability, 'unsupported', probedAt, projectionVersion);
        return true;
    }
    selectProbeCandidate(replayScope, model, candidates = PROVIDER_CAPABILITIES) {
        return candidates.find(capability => this.status(replayScope, model, capability) === 'unknown');
    }
    hydrate(replayScope, capabilities) {
        if (!capabilities)
            return;
        for (const [model, perModel] of Object.entries(capabilities)) {
            for (const capability of PROVIDER_CAPABILITIES) {
                const entry = perModel?.[capability];
                if (entry)
                    this.entries.set(this.key(replayScope, model, capability), entry);
            }
        }
    }
    invalidateScope(replayScope) {
        const prefix = `${replayScope}\0`;
        for (const key of this.entries.keys()) {
            if (key.startsWith(prefix))
                this.entries.delete(key);
        }
    }
    clear() {
        this.entries.clear();
    }
}
