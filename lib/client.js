window.__ModuleLoader__.load({ id: "dsh-plugin-chatgpt-siwc", factory: (require) => { var module = { exports: {} }; var exports = module.exports;
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/diagnostics/schema.ts
var import_zod = require("zod");
var count = import_zod.z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
var hash = import_zod.z.string().regex(/^[a-f0-9]{64}$/);
var boundedId = import_zod.z.string().min(1).max(64);
var requestCategorySchema = import_zod.z.enum(["conversation", "subagent", "compaction", "session-title", "independent", "connection-test"]);
var diagnosticReasonSchema = import_zod.z.enum([
  "cold-connection",
  "no-baseline",
  "unconfirmed-response",
  "settings-changed",
  "prefix-changed",
  "continued",
  "previous-response-missing",
  "socket-fallback",
  "independent-call",
  "websocket-disabled",
  "not-started",
  "ws-cooldown",
  "planned-rotation",
  "connection-limit",
  "health-check-failed"
]);
var replayReasonSchema = import_zod.z.enum([
  "intact",
  "edited",
  "compacted",
  "reordered",
  "scope-changed",
  "model-changed",
  "missing-metadata"
]);
var diagnosticsFilterSchema = import_zod.z.strictObject({
  category: import_zod.z.union([requestCategorySchema, import_zod.z.literal("all")]).optional(),
  model: import_zod.z.string().min(1).max(512).optional(),
  reason: import_zod.z.union([diagnosticReasonSchema, import_zod.z.literal("all")]).optional()
});
var cacheDiagnosticStatusSchema = import_zod.z.enum([
  "cache_hit",
  "cache_miss",
  "comparison_response_not_found",
  "unavailable"
]);
var cacheDiagnosticReasonSchema = import_zod.z.enum([
  "model",
  "service_tier",
  "tools",
  "reasoning_effort",
  "format",
  "response_format",
  "verbosity",
  "compaction",
  "prefix_mismatch",
  "ttl_expired",
  "cache_evicted",
  "unknown"
]);
var diagnosticRecordSchema = import_zod.z.object({
  id: import_zod.z.string().regex(/^[a-zA-Z0-9-]{1,64}$/),
  startedAt: count,
  durationMs: count,
  runtimeId: import_zod.z.string().uuid().optional(),
  keyId: boundedId.optional(),
  attemptId: boundedId.optional(),
  baselineRequestId: boundedId.optional(),
  routing: import_zod.z.object({
    wireSessionHash: hash,
    connectionHash: hash,
    previousGapMs: count.optional(),
    accountChanged: import_zod.z.boolean().optional(),
    connectionChanged: import_zod.z.boolean().optional(),
    modelChanged: import_zod.z.boolean().optional(),
    wireSessionChanged: import_zod.z.boolean().optional()
  }).optional(),
  durability: import_zod.z.object({
    reason: import_zod.z.enum(["no-candidate", "session-missing", "flush-failed", "history-mismatch", "confirmed", "error"]),
    candidates: count,
    confirmed: count
  }).optional(),
  metering: import_zod.z.object({
    usage: import_zod.z.enum(["missing", "invalid", "reported"]),
    cache: import_zod.z.enum(["missing", "invalid", "zero", "positive"]),
    reportedInputTokens: count.optional(),
    reportedCachedTokens: count.optional(),
    reportedOutputTokens: count.optional(),
    reportedCacheWriteTokens: count.optional()
  }).optional(),
  server: import_zod.z.object({
    responseIdHash: hash.optional(),
    model: import_zod.z.string().regex(/^[a-zA-Z0-9._:-]{1,128}$/).optional(),
    status: import_zod.z.enum(["completed", "failed", "incomplete", "cancelled", "in_progress"]).optional(),
    failure: import_zod.z.enum(["rate-limit", "authentication", "context-limit", "previous-response", "other"]).optional(),
    reasoningEffort: import_zod.z.string().regex(/^[a-zA-Z0-9._:-]{1,64}$/).optional(),
    cacheDiagnostics: import_zod.z.object({
      status: cacheDiagnosticStatusSchema,
      reason: cacheDiagnosticReasonSchema.optional(),
      reasons: import_zod.z.array(cacheDiagnosticReasonSchema).max(16).optional(),
      reusableTokens: count.optional(),
      lostTokens: count.optional()
    }).optional()
  }).optional(),
  disconnect: import_zod.z.object({
    cause: import_zod.z.enum(["handshake-failed", "remote-closed", "socket-error", "timeout", "send-failed", "health-check-failed", "connection-limit"]),
    closeCode: count.max(65535).optional(),
    lastEventType: import_zod.z.string().regex(/^[a-zA-Z0-9._:-]{1,96}$/).optional(),
    lastEventSequence: count.optional()
  }).optional(),
  request: import_zod.z.object({
    inputItems: count,
    toolCount: count,
    cacheKeyPresent: import_zod.z.boolean(),
    cacheRetention: import_zod.z.enum(["in_memory", "24h"]).optional(),
    cacheTtl: import_zod.z.enum(["30m", "12h"]).optional(),
    cacheMode: import_zod.z.literal("implicit").optional(),
    comparisonIdPresent: import_zod.z.boolean().optional()
  }).optional(),
  timings: import_zod.z.object({
    prepareStartedAt: count.optional(),
    requestReadyAt: count.optional(),
    handshakeStartedAt: count.optional(),
    handshakeCompletedAt: count.optional(),
    requestSentAt: count.optional(),
    firstServerEventAt: count.optional(),
    firstContentAt: count.optional(),
    firstTextAt: count.optional(),
    terminalAt: count.optional(),
    firstContentMs: count.optional(),
    firstTextMs: count.optional()
  }).optional(),
  replay: import_zod.z.object({
    totalBlocks: count,
    nativeBlocks: count,
    degradedBlocks: count,
    reasons: import_zod.z.array(replayReasonSchema).max(16).optional()
  }).optional(),
  accountKey: hash,
  sessionKey: hash.optional(),
  model: import_zod.z.string().min(1).max(512),
  category: requestCategorySchema,
  outcome: import_zod.z.enum(["completed", "failed", "cancelled"]),
  sent: import_zod.z.boolean().optional(),
  inputTokens: count.optional(),
  cachedTokens: count.optional(),
  cacheWriteTokens: count.optional(),
  cacheWriteIncomplete: import_zod.z.boolean().optional(),
  outputTokens: count.optional(),
  transport: import_zod.z.array(import_zod.z.object({
    mode: import_zod.z.enum(["ws-full", "ws-incremental", "http-fallback", "http", "not-started"]),
    reason: diagnosticReasonSchema,
    firstDifference: count.optional(),
    attempt: count.optional(),
    connection: import_zod.z.object({
      state: import_zod.z.enum(["new", "reused"]),
      cause: import_zod.z.enum([
        "first-use",
        "idle-expired",
        "capacity-evicted",
        "credential-rotated",
        "invalidated",
        "cancelled",
        "remote-closed",
        "socket-error",
        "timeout",
        "send-failed",
        "handshake-failed",
        "request-failed",
        "concurrent-call",
        "duplicate-idle",
        "unknown",
        "planned-rotation",
        "connection-limit",
        "health-check-failed"
      ]),
      idleMs: count.optional(),
      ageMs: count.optional(),
      closeCode: count.max(65535).optional(),
      socketGeneration: count.optional()
    }).optional()
  })).max(8),
  prefixSkipped: import_zod.z.literal("budget-exceeded").optional(),
  prefix: import_zod.z.object({
    instructionsHash: hash,
    toolsHash: hash,
    settingsHash: hash,
    policyHash: hash.optional(),
    inputHash: hash,
    developerHashes: import_zod.z.array(hash).max(64).optional(),
    systemPromptSource: import_zod.z.enum(["system-field", "leading-message", "in-history", "none"]).optional(),
    expectedOutputMatched: import_zod.z.boolean().optional(),
    itemCount: count,
    previousItemCount: count.optional(),
    sharedItems: count.optional(),
    firstDifference: count.optional(),
    change: import_zod.z.enum(["first", "unchanged", "append", "changed"]),
    instructionsChanged: import_zod.z.boolean().optional(),
    toolsChanged: import_zod.z.boolean().optional(),
    settingsChanged: import_zod.z.boolean().optional()
  }).optional()
}).refine((value) => value.inputTokens === void 0 || (value.cachedTokens === void 0 || value.cachedTokens <= value.inputTokens) && (value.cacheWriteTokens === void 0 || (value.cachedTokens ?? 0) + value.cacheWriteTokens <= value.inputTokens));
var diagnosticSnapshotSchema = import_zod.z.object({
  retained: count.max(2e3),
  limit: import_zod.z.literal(2e3),
  since: count.optional(),
  storageError: import_zod.z.string().max(256).optional(),
  groups: import_zod.z.array(import_zod.z.object({
    category: requestCategorySchema,
    requests: count,
    measuredRequests: count,
    failed: count,
    inputTokens: count,
    cachedTokens: count,
    cacheWriteTokens: count.optional(),
    outputTokens: count,
    durationMs: count
  })).max(6),
  reasons: import_zod.z.array(import_zod.z.object({ reason: diagnosticReasonSchema, requests: count })).max(15),
  recent: import_zod.z.array(diagnosticRecordSchema).max(2e3),
  records: import_zod.z.array(diagnosticRecordSchema).max(2e3).optional(),
  models: import_zod.z.array(import_zod.z.string().min(1).max(512)).max(2e3).optional(),
  metrics: import_zod.z.object({
    cacheReadRate: import_zod.z.number().min(0).max(1).optional(),
    meteringCoverageRate: import_zod.z.number().min(0).max(1).optional(),
    totalInputTokens: count,
    cachedTokens: count,
    cacheWriteTokens: count.optional(),
    otherInputTokens: count.optional(),
    missingCacheSamples: count
  }).optional()
});

// src/remote.ts
var import_zod2 = require("zod");
var REMOTE_PACKAGE = "dsh-plugin-chatgpt-siwc";
var REMOTE_NAMESPACE = "chatgptSiwc";
var count2 = import_zod2.z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
var identifier = import_zod2.z.string().min(1).max(512);
var quotaSnapshot = import_zod2.z.strictObject({
  updatedAt: count2,
  buckets: import_zod2.z.array(import_zod2.z.strictObject({
    id: identifier,
    name: import_zod2.z.string().optional(),
    model: identifier.optional(),
    planType: import_zod2.z.string().optional(),
    windows: import_zod2.z.array(import_zod2.z.strictObject({
      usedPercent: import_zod2.z.number().min(0).max(100),
      windowDurationMins: import_zod2.z.number().positive(),
      resetsAt: count2.optional()
    })),
    credits: import_zod2.z.strictObject({ unlimited: import_zod2.z.boolean(), balance: import_zod2.z.string().optional() }).optional()
  }))
});
var quotaFields = { snapshot: quotaSnapshot.optional(), error: import_zod2.z.string().optional() };
var codexQuotaFields = {
  ...quotaFields,
  state: import_zod2.z.enum(["disconnected", "connecting", "ready", "unavailable"]),
  email: import_zod2.z.string().optional(),
  planType: import_zod2.z.string().optional(),
  sourceKey: import_zod2.z.string().regex(/^[a-f0-9]{64}$/).optional(),
  persistentLink: import_zod2.z.boolean().optional(),
  linkedToCurrent: import_zod2.z.boolean().optional()
};
var quotaSchema = import_zod2.z.strictObject({
  codex: import_zod2.z.strictObject({ ...codexQuotaFields, id: identifier.optional() }),
  accounts: import_zod2.z.array(import_zod2.z.strictObject({ ...codexQuotaFields, id: identifier })).max(128).optional(),
  selectedAccountId: identifier.optional(),
  current: import_zod2.z.strictObject({
    ...quotaFields,
    state: import_zod2.z.enum(["ready", "unavailable"]),
    source: import_zod2.z.literal("linked-codex")
  }).optional()
});
var cacheSettingsSchema = import_zod2.z.strictObject({
  ttl: import_zod2.z.enum(["30m", "12h"]).optional(),
  comparisonDiagnostics: import_zod2.z.boolean().optional(),
  configurationUpdate: import_zod2.z.boolean().optional(),
  toolAdditions: import_zod2.z.boolean().optional()
});
var statusSchema = import_zod2.z.strictObject({
  accounts: import_zod2.z.array(import_zod2.z.strictObject({ id: identifier, email: import_zod2.z.string().optional(), authenticated: import_zod2.z.boolean(), planEnabled: import_zod2.z.boolean() })),
  activeAccountId: identifier.optional(),
  quota: quotaSchema.optional(),
  diagnostics: diagnosticSnapshotSchema.optional(),
  authenticated: import_zod2.z.boolean(),
  signingIn: import_zod2.z.boolean(),
  email: import_zod2.z.string().optional(),
  planEnabled: import_zod2.z.boolean(),
  availability: import_zod2.z.enum(["ready", "unavailable", "usage-limited"]),
  error: import_zod2.z.string().optional(),
  models: import_zod2.z.array(import_zod2.z.strictObject({
    id: identifier,
    name: import_zod2.z.string(),
    verified: import_zod2.z.boolean().optional(),
    contextWindow: count2.positive().optional(),
    defaultContextWindow: count2.positive().optional(),
    maxContextWindow: count2.positive().optional(),
    contextWindowOverride: count2.positive().optional()
  })),
  authorizedSessions: import_zod2.z.array(identifier),
  allowBackground: import_zod2.z.boolean(),
  cacheSettings: cacheSettingsSchema.optional(),
  usage: import_zod2.z.strictObject({
    requests: count2,
    inputTokens: count2,
    outputTokens: count2,
    cachedTokens: count2,
    cacheWriteTokens: count2.optional(),
    cacheMeasuredInputTokens: count2.optional(),
    cacheMeasuredTokens: count2.optional()
  })
});
function codec(typeSymbol, schema) {
  return { mode: "strict", typeSymbol, create: () => schema };
}
function method(name, parameter, result = codec("SiwcStatus", statusSchema)) {
  return {
    id: `${REMOTE_PACKAGE}#${REMOTE_NAMESPACE}/${name}`,
    service: REMOTE_NAMESPACE,
    namespace: REMOTE_NAMESPACE,
    method: name,
    invocation: { kind: "direct" },
    parameters: parameter === void 0 ? [] : [{
      name: parameter.name,
      wire: parameter.name,
      source: "json",
      codec: parameter.codec
    }],
    result
  };
}
var descriptors = [
  method("status"),
  method(
    "queryDiagnostics",
    { name: "filter", codec: codec("DiagnosticsFilter", diagnosticsFilterSchema) },
    codec("DiagnosticsSnapshot", diagnosticSnapshotSchema)
  ),
  method("setContextWindow", { name: "setting", codec: codec("ContextWindowSetting", import_zod2.z.strictObject({
    accountId: identifier,
    modelId: identifier,
    contextWindow: count2.positive().nullable()
  })) }),
  method("setCacheSettings", { name: "settings", codec: codec("CacheSettings", cacheSettingsSchema) }),
  method("linkCodexQuota", { name: "setting", codec: codec("QuotaLinkSetting", import_zod2.z.strictObject({ accountId: identifier, sourceKey: import_zod2.z.string().regex(/^[a-f0-9]{64}$/) })) }),
  method("unlinkCodexQuota", { name: "accountId", codec: codec("string", identifier) }),
  method("refreshQuota"),
  method("connectCodexQuota"),
  method("cancelCodexQuota"),
  method("disconnectCodexQuota"),
  method("addCodexQuota"),
  method("selectCodexQuota", { name: "id", codec: codec("string", identifier) }),
  method("removeCodexQuota", { name: "id", codec: codec("string", identifier) }),
  method("beginSignIn"),
  method("addAccount"),
  method("switchAccount", { name: "accountId", codec: codec("string", identifier) }),
  method("removeAccount", { name: "accountId", codec: codec("string", identifier) }),
  method("reauthorizeAccount", { name: "accountId", codec: codec("string", identifier) }),
  method("cancelSignIn"),
  method("signOut"),
  method("refreshModels"),
  method("probeModel", { name: "modelId", codec: codec("string", identifier) }),
  method("authorizeSession", { name: "sessionId", codec: codec("string", identifier) }),
  method("revokeSession", { name: "sessionId", codec: codec("string", identifier) }),
  method("setBackgroundAllowed", { name: "allowed", codec: codec("boolean", import_zod2.z.boolean()) })
];
var remoteContribution = {
  package: REMOTE_PACKAGE,
  descriptors
};
var contribution = remoteContribution;

// src/i18n.ts
var key = "dsh-plugin-chatgpt-siwc.language";
var listeners = /* @__PURE__ */ new Set();
function resolveLocale(tag) {
  const language = tag.toLowerCase().split(/[-_]/)[0];
  return language === "zh" || language === "ru" ? language : "en";
}
function readPreference() {
  try {
    const saved = window.localStorage.getItem(key);
    if (saved === "en" || saved === "ru" || saved === "zh") return saved;
  } catch {
  }
  return "auto";
}
var preference = typeof window === "undefined" ? "auto" : readPreference();
var getPreference = () => preference;
function getLocale() {
  if (preference !== "auto") return preference;
  if (typeof document === "undefined") return "zh";
  return resolveLocale(document.documentElement.lang || navigator.language || "en");
}
function subscribeLanguage(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
function setPreference(next) {
  preference = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(key, next);
    } catch {
    }
  }
  listeners.forEach((listener) => listener());
}
function tr(zh, en, ru) {
  const locale = getLocale();
  return locale === "ru" ? ru : locale === "en" ? en : zh;
}

// src/client/controller.ts
var pendingField = { status: "statusPending", refreshQuota: "quotaPending", refreshModels: "modelsPending" };
var errorField = { status: "error", refreshQuota: "quotaError", refreshModels: "modelsError" };
var SiwcController = class {
  constructor(remote) {
    this.remote = remote;
  }
  remote;
  snapshot = {};
  listeners = /* @__PURE__ */ new Set();
  timer;
  disposed = false;
  quotaWatchers = 0;
  stopQuotaWatch;
  quotaWatchKey;
  quotaRequestedAt;
  mutationGeneration = 0;
  modelsRevision = 0;
  quotaRevision = 0;
  reads = /* @__PURE__ */ new Map();
  getSnapshot = () => this.snapshot;
  subscribe = (listener) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };
  watchQuota() {
    if (this.disposed) return () => {
    };
    if (this.quotaWatchers++ === 0) this.startQuotaWatch();
    let released = false;
    return () => {
      if (released || this.disposed) return;
      released = true;
      if (--this.quotaWatchers === 0) {
        this.stopQuotaWatch?.();
        this.stopQuotaWatch = void 0;
      }
    };
  }
  async queryDiagnostics(filter) {
    const result = await this.remote.queryDiagnostics(filter);
    if (!result.ok) throw new Error(result.error.message);
    return result.value;
  }
  async run(action, value) {
    if (action === "status" || action === "refreshQuota" || action === "refreshModels") return this.read(action);
    if (this.disposed || this.snapshot.pending) return;
    this.mutationGeneration++;
    clearTimeout(this.timer);
    this.update({ ...this.snapshot, pending: action, error: void 0 });
    try {
      const result = await this.invoke(action, value);
      if (this.disposed) return;
      if (result.ok) {
        this.modelsRevision++;
        this.quotaRevision++;
        this.update({ ...this.snapshot, status: result.value, pending: void 0 });
      } else this.update({ ...this.snapshot, pending: void 0, error: result.error.message });
    } catch {
      if (!this.disposed) this.update({ ...this.snapshot, pending: void 0, error: tr("\u8FDE\u63A5 DSH \u670D\u52A1\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002", "Could not connect to the DSH service. Try again.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u043A \u0441\u043B\u0443\u0436\u0431\u0435 DSH. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.") });
    }
    this.schedulePoll();
  }
  read(action) {
    const existing = this.reads.get(action);
    if (existing) return existing;
    if (this.disposed || this.snapshot.pending) return Promise.resolve();
    const generation = this.mutationGeneration;
    const revisions = {
      models: this.modelsRevision,
      quota: this.quotaRevision,
      quotaSource: this.snapshot.status && this.quotaWatchIdentity(this.snapshot.status)
    };
    const task = Promise.resolve().then(async () => {
      try {
        const result = await this.invoke(action);
        if (this.disposed || generation !== this.mutationGeneration) return;
        if (result.ok) this.applyRead(action, result.value, revisions);
        else this.update({ ...this.snapshot, [errorField[action]]: result.error.message });
      } catch {
        if (!this.disposed && generation === this.mutationGeneration) {
          this.update({ ...this.snapshot, [errorField[action]]: tr("\u8FDE\u63A5 DSH \u670D\u52A1\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002", "Could not connect to the DSH service. Try again.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u043A \u0441\u043B\u0443\u0436\u0431\u0435 DSH. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.") });
        }
      } finally {
        this.reads.delete(action);
        if (!this.disposed) {
          this.update({ ...this.snapshot, [pendingField[action]]: false });
          this.schedulePoll();
        }
      }
    });
    this.reads.set(action, task);
    if (action === "refreshQuota" && this.snapshot.status) {
      this.quotaWatchKey = this.quotaWatchIdentity(this.snapshot.status);
      this.quotaRequestedAt = Date.now();
    }
    this.update({ ...this.snapshot, [pendingField[action]]: true, [errorField[action]]: void 0 });
    return task;
  }
  applyRead(action, result, revisions) {
    let status = result;
    const current = this.snapshot.status;
    const sameAccount = current && this.quotaIdentity(current) === this.quotaIdentity(result);
    if (current && action !== "status" && !sameAccount) return;
    if (current && action === "refreshQuota" && revisions.quotaSource !== void 0 && this.quotaWatchIdentity(current) !== revisions.quotaSource) return;
    if (current && action === "refreshQuota") {
      status = { ...current, quota: result.quota };
      this.quotaRevision++;
    } else if (current && action === "refreshModels") {
      status = { ...current, models: result.models, availability: result.availability, error: result.error };
      this.modelsRevision++;
    } else if (current && sameAccount) {
      if (this.quotaRevision !== revisions.quota) status = { ...status, quota: current.quota };
      if (this.modelsRevision !== revisions.models) status = { ...status, models: current.models, availability: current.availability, error: current.error };
    }
    this.update({ ...this.snapshot, status });
  }
  schedulePoll() {
    clearTimeout(this.timer);
    if ((this.snapshot.status?.signingIn || quotaConnecting(this.snapshot.status)) && !this.disposed) {
      this.timer = setTimeout(() => {
        void this.run("status");
      }, 1500);
    }
  }
  dispose() {
    this.disposed = true;
    clearTimeout(this.timer);
    this.stopQuotaWatch?.();
    this.stopQuotaWatch = void 0;
    this.quotaWatchers = 0;
    this.listeners.clear();
  }
  startQuotaWatch() {
    const refresh = () => {
      const { status, pending, quotaPending } = this.snapshot;
      if (!status || pending || quotaPending || status.signingIn || status.quota?.codex.state === "connecting") return;
      if (typeof document !== "undefined" && document.visibilityState !== "visible") return;
      const sameSource = this.quotaWatchKey === this.quotaWatchIdentity(status);
      if (sameSource && this.quotaRequestedAt !== void 0 && Date.now() - this.quotaRequestedAt < 6e4) return;
      void this.run("refreshQuota");
    };
    const unsubscribe = this.subscribe(refresh);
    const interval = setInterval(refresh, 6e4);
    if (typeof document !== "undefined") document.addEventListener("visibilitychange", refresh);
    if (typeof window !== "undefined") window.addEventListener("focus", refresh);
    this.stopQuotaWatch = () => {
      unsubscribe();
      clearInterval(interval);
      if (typeof document !== "undefined") document.removeEventListener("visibilitychange", refresh);
      if (typeof window !== "undefined") window.removeEventListener("focus", refresh);
    };
    refresh();
  }
  quotaIdentity(status) {
    return `${status.activeAccountId ?? "signed-out"}:${status.authenticated}`;
  }
  quotaWatchIdentity(status) {
    return `${this.quotaIdentity(status)}:${status.quota?.selectedAccountId ?? ""}:${status.quota?.codex.sourceKey ?? ""}`;
  }
  invoke(action, value) {
    if (action === "setContextWindow") {
      if (!value || typeof value !== "object" || !("contextWindow" in value)) throw new Error(tr("\u4E0A\u4E0B\u6587\u7A97\u53E3\u8BBE\u7F6E\u683C\u5F0F\u9519\u8BEF\u3002", "Invalid context window setting format.", "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043E\u043A\u043D\u0430 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430."));
      return this.remote.setContextWindow(value);
    }
    if (action === "setCacheSettings") {
      if (!value || typeof value !== "object") throw new Error(tr("\u7F13\u5B58\u589E\u5F3A\u8BBE\u7F6E\u683C\u5F0F\u9519\u8BEF\u3002", "Invalid cache enhancement settings format.", "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A \u043A\u0435\u0448\u0430."));
      return this.remote.setCacheSettings(value);
    }
    if (action === "linkCodexQuota") {
      if (!value || typeof value !== "object" || !("sourceKey" in value)) throw new Error(tr("\u989D\u5EA6\u5173\u8054\u683C\u5F0F\u9519\u8BEF\u3002", "Invalid quota link format.", "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0438 \u043A\u0432\u043E\u0442\u044B."));
      return this.remote.linkCodexQuota(value);
    }
    if (action === "setBackgroundAllowed") return this.remote[action](value === true);
    if (action === "probeModel" || action === "authorizeSession" || action === "revokeSession" || action === "switchAccount" || action === "removeAccount" || action === "reauthorizeAccount" || action === "unlinkCodexQuota" || action === "selectCodexQuota" || action === "removeCodexQuota") {
      return this.remote[action](String(value ?? ""));
    }
    return this.remote[action]();
  }
  update(snapshot) {
    this.snapshot = snapshot;
    for (const listener of this.listeners) listener();
  }
};
function quotaConnecting(status) {
  const quota = status?.quota;
  return quota?.codex.state === "connecting" || quota?.accounts?.some((account) => account.state === "connecting") === true;
}

// src/client/Settings.tsx
var import_react5 = require("react");
var import_dsh_client_ui_primitives5 = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/Quota.tsx
var import_react2 = require("react");
var import_dsh_client_ui_primitives2 = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/QuotaAssociation.tsx
var import_react = require("react");
var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
var import_jsx_runtime = require("react/jsx-runtime");
function QuotaAssociation({ controller, status, busy }) {
  const codex = status.quota?.codex;
  const accountId = status.activeAccountId;
  const sourceKey = codex?.sourceKey;
  const [confirmation, setConfirmation] = (0, import_react.useState)();
  (0, import_react.useEffect)(() => {
    setConfirmation(void 0);
  }, [accountId, sourceKey, status.quota?.selectedAccountId]);
  if (!accountId || !status.authenticated || !sourceKey || !codex?.snapshot) return null;
  const account = status.accounts.find((value) => value.id === accountId);
  if (codex.linkedToCurrent) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontSize: 12 }, children: tr("\u5DF2\u5173\u8054\u5F53\u524D\u804A\u5929\u8D26\u53F7\uFF0C\u4F1A\u8BDD\u4E2D\u53EF\u67E5\u770B\u989D\u5EA6\u3002", "Linked to the current chat account. You can view the quota in chat.", "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D \u043A \u0442\u0435\u043A\u0443\u0449\u0435\u043C\u0443 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0443 \u0447\u0430\u0442\u0430. \u041B\u0438\u043C\u0438\u0442\u044B \u0432\u0438\u0434\u043D\u044B \u0432 \u0447\u0430\u0442\u0435.") }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { size: "sm", variant: "ghost", disabled: busy, onClick: () => {
      void controller.run("unlinkCodexQuota", accountId);
    }, children: tr("\u89E3\u9664\u5173\u8054", "Unlink", "\u041E\u0442\u0432\u044F\u0437\u0430\u0442\u044C") })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "grid", gap: 10 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_dsh_client_ui_primitives.Button,
      {
        size: "sm",
        variant: "outline",
        disabled: busy || codex.state !== "ready",
        onClick: () => {
          setConfirmation({ accountId, sourceKey });
        },
        children: tr("\u5173\u8054\u5230\u5F53\u524D\u804A\u5929\u8D26\u53F7", "Link to current chat account", "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u043A \u0442\u0435\u043A\u0443\u0449\u0435\u043C\u0443 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0443 \u0447\u0430\u0442\u0430")
      }
    ) }),
    confirmation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { role: "group", "aria-label": tr("\u786E\u8BA4\u989D\u5EA6\u8D26\u53F7\u5173\u8054", "Confirm quota account link", "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0438 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u043E\u0432"), style: { display: "grid", gap: 8, fontSize: 12 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { overflowWrap: "anywhere" }, children: [
        tr("\u804A\u5929\u8D26\u53F7\uFF1A", "Chat account: ", "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0447\u0430\u0442\u0430: "),
        account?.email ?? tr("\u5F53\u524D\u8D26\u53F7", "Current account", "\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { overflowWrap: "anywhere" }, children: [
        tr("\u989D\u5EA6\u8D26\u53F7\uFF1A", "Quota account: ", "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u043E\u0432: "),
        codex.email ?? tr("\u5F53\u524D Codex \u767B\u5F55", "Current Codex account", "\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 Codex"),
        codex.planType ? ` \xB7 ${codex.planType}` : ""
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { margin: 0 }, children: tr("\u8BF7\u786E\u8BA4\u4E24\u4E2A\u767B\u5F55\u5C5E\u4E8E\u540C\u4E00 ChatGPT \u8D26\u53F7\u548C\u5DE5\u4F5C\u533A\u3002\u786E\u8BA4\u540E\uFF0C\u4F1A\u8BDD\u6807\u8BC6\u4F7F\u7528\u6B64\u8FDE\u63A5\u7684\u989D\u5EA6\u3002", "Make sure both sign-ins use the same ChatGPT account and workspace. Once linked, the chat indicator will show the quota for this connection.", "\u0423\u0431\u0435\u0434\u0438\u0442\u0435\u0441\u044C, \u0447\u0442\u043E \u0432 \u043E\u0431\u043E\u0438\u0445 \u0441\u043B\u0443\u0447\u0430\u044F\u0445 \u0432\u044B \u0432\u043E\u0448\u043B\u0438 \u0432 \u043E\u0434\u0438\u043D \u0438 \u0442\u043E\u0442 \u0436\u0435 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 ChatGPT \u0438 \u0432\u044B\u0431\u0440\u0430\u043B\u0438 \u043E\u0434\u043D\u043E \u0438 \u0442\u043E \u0436\u0435 \u0440\u0430\u0431\u043E\u0447\u0435\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E. \u041F\u043E\u0441\u043B\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0438 \u0438\u043D\u0434\u0438\u043A\u0430\u0442\u043E\u0440 \u0432 \u0447\u0430\u0442\u0435 \u043F\u043E\u043A\u0430\u0436\u0435\u0442 \u043B\u0438\u043C\u0438\u0442\u044B \u044D\u0442\u043E\u0433\u043E \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F.") }),
      !codex.persistentLink && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { margin: 0 }, children: tr("\u6B64 Codex \u7248\u672C\u672A\u63D0\u4F9B\u7A33\u5B9A\u8D26\u53F7\u6807\u8BC6\uFF0C\u91CD\u542F\u540E\u9700\u8981\u91CD\u65B0\u786E\u8BA4\u5173\u8054\u3002", "This version of Codex does not provide a stable account ID. Confirm the link again after restarting.", "\u042D\u0442\u0430 \u0432\u0435\u0440\u0441\u0438\u044F Codex \u043D\u0435 \u043F\u0440\u0435\u0434\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430. \u041F\u043E\u0441\u043B\u0435 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u043D\u0443\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u0441\u043D\u043E\u0432\u0430 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0443.") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", gap: 8 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Button, { size: "sm", variant: "ghost", disabled: busy, onClick: () => {
          setConfirmation(void 0);
        }, children: tr("\u53D6\u6D88", "Cancel", "\u041E\u0442\u043C\u0435\u043D\u0430") }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          import_dsh_client_ui_primitives.Button,
          {
            size: "sm",
            disabled: busy || confirmation.accountId !== accountId || confirmation.sourceKey !== sourceKey,
            onClick: () => {
              void controller.run("linkCodexQuota", confirmation).then(() => {
                setConfirmation(void 0);
              });
            },
            children: tr("\u786E\u8BA4\u5173\u8054", "Confirm link", "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0443")
          }
        )
      ] })
    ] })
  ] });
}

// src/client/errors.ts
var messages = {
  "\u8FDE\u63A5 DSH \u670D\u52A1\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002": ["Could not connect to the DSH service. Try again.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u043A \u0441\u043B\u0443\u0436\u0431\u0435 DSH. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "ChatGPT \u8FDE\u63A5\u5DF2\u53D8\u66F4\u3002": ["The ChatGPT connection changed.", "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043A ChatGPT \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u043E\u0441\u044C."],
  "ChatGPT \u8FDE\u63A5\u5DF2\u53D8\u66F4\uFF0C\u8BF7\u91CD\u65B0\u53D1\u8D77\u8BF7\u6C42\u3002": ["The ChatGPT connection changed. Send the request again.", "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043A ChatGPT \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u043E\u0441\u044C. \u041E\u0442\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0437\u0430\u043F\u0440\u043E\u0441 \u0435\u0449\u0451 \u0440\u0430\u0437."],
  "ChatGPT \u8FDE\u63A5\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002": ["Could not connect to ChatGPT. Check your network and try again.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u043A ChatGPT. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0442\u044C \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "\u672C\u5730\u7528\u91CF\u7EDF\u8BA1\u4FDD\u5B58\u5931\u8D25\u3002": ["Could not save local usage statistics.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435."],
  "\u5DF2\u9000\u51FA\u672C\u673A\u8FDE\u63A5\uFF1B\u8FDC\u7A0B\u64A4\u9500\u5C1A\u672A\u786E\u8BA4\uFF0C\u53EF\u5728 ChatGPT \u8BBE\u7F6E\u4E2D\u65AD\u5F00\u5E94\u7528\u3002": ["Signed out locally. Remote revocation is unconfirmed. You can disconnect the app in ChatGPT settings.", "\u0412\u044B \u0432\u044B\u0448\u043B\u0438 \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435. \u041E\u0442\u0437\u044B\u0432 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D. \u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043C\u043E\u0436\u043D\u043E \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 ChatGPT."],
  "\u8BF7\u5148\u5237\u65B0\u6A21\u578B\u76EE\u5F55\u5E76\u9009\u62E9\u6A21\u578B\u3002": ["Refresh the model list and select a model first.", "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u043F\u0438\u0441\u043E\u043A \u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C."],
  "\u4E0A\u4E0B\u6587\u7A97\u53E3\u987B\u4E3A\u6B63\u6574\u6570\uFF0C\u4E14\u4E0D\u8D85\u8FC7\u670D\u52A1\u7AEF\u63D0\u4F9B\u7684\u6700\u5927\u503C\u3002": ["Enter a positive integer no greater than the server\u2019s context limit.", "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0446\u0435\u043B\u043E\u0435 \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u0432 \u043F\u0440\u0435\u0434\u0435\u043B\u0430\u0445 \u043B\u0438\u043C\u0438\u0442\u0430 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430 \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435."],
  "\u5F53\u524D\u8D26\u53F7\u5DF2\u53D8\u66F4\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002": ["The active account changed. Refresh and try again.", "\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "\u4F1A\u8BDD\u4E0D\u5B58\u5728\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u4F1A\u8BDD\u3002": ["Session not found. Reopen it.", "\u0421\u0435\u0441\u0441\u0438\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0435\u0451 \u0437\u0430\u043D\u043E\u0432\u043E."],
  "\u989D\u5EA6\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\u3002": ["The quota service is not ready yet.", "\u0421\u043B\u0443\u0436\u0431\u0430 \u043A\u0432\u043E\u0442 \u0435\u0449\u0451 \u043D\u0435 \u0433\u043E\u0442\u043E\u0432\u0430."],
  "\u767B\u5F55\u5730\u5740\u65E0\u6548\u3002": ["Invalid sign-in URL.", "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0430\u0434\u0440\u0435\u0441 \u0432\u0445\u043E\u0434\u0430."],
  "Codex \u767B\u5F55\u5730\u5740\u65E0\u6548\u3002": ["Invalid Codex sign-in URL.", "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0430\u0434\u0440\u0435\u0441 \u0432\u0445\u043E\u0434\u0430 \u0432 Codex."],
  "\u7CFB\u7EDF\u6D4F\u89C8\u5668\u672A\u80FD\u6253\u5F00\uFF0C\u8BF7\u68C0\u67E5\u9ED8\u8BA4\u6D4F\u89C8\u5668\u540E\u91CD\u8BD5\u3002": ["Could not open the default browser. Check its settings and try again.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0435\u0433\u043E \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "\u8D26\u53F7\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5237\u65B0\u5217\u8868\u3002": ["Account not found. Refresh the list.", "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u043F\u0438\u0441\u043E\u043A."],
  "\u8BF7\u5148\u8FDE\u63A5 ChatGPT\u3002": ["Connect ChatGPT first.", "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 ChatGPT."],
  "\u8BF7\u5728 ChatGPT \u4E2D\u6388\u6743\u6B64\u5E94\u7528\u4F7F\u7528\u8BA1\u5212\u3002": ["Allow this app to use your plan in ChatGPT.", "\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0432\u0430\u0448 \u0442\u0430\u0440\u0438\u0444 \u0432 ChatGPT."],
  "ChatGPT \u4F1A\u8BDD\u5C1A\u672A\u5230\u53EF\u7EED\u671F\u65F6\u95F4\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002": ["Too early to renew the ChatGPT session. Try again later.", "\u0421\u0435\u0441\u0441\u0438\u044E ChatGPT \u043F\u043E\u043A\u0430 \u043D\u0435\u043B\u044C\u0437\u044F \u043F\u0440\u043E\u0434\u043B\u0438\u0442\u044C. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443 \u043F\u043E\u0437\u0436\u0435."],
  "\u767B\u5F55\u64CD\u4F5C\u5DF2\u53D6\u6D88\u3002": ["Sign-in cancelled.", "\u0412\u0445\u043E\u0434 \u043E\u0442\u043C\u0435\u043D\u0451\u043D."],
  "\u767B\u5F55\u6388\u6743\u672A\u5B8C\u6210\uFF0C\u8BF7\u5728 DSH \u4E2D\u91CD\u8BD5\u3002": ["Authorization incomplete. Try again in DSH.", "\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F \u043D\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443 \u0432 DSH."],
  "\u767B\u5F55\u6388\u6743\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002": ["Authorization failed. Try again.", "\u041E\u0448\u0438\u0431\u043A\u0430 \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u0438. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "\u542F\u52A8\u672C\u673A\u767B\u5F55\u56DE\u8C03\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002": ["Could not start the local sign-in listener. Try again.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A \u0432\u0445\u043E\u0434\u0430. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "\u767B\u5F55\u5DF2\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5\u3002": ["Sign-in timed out. Try again.", "\u0412\u0440\u0435\u043C\u044F \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u044F \u0432\u0445\u043E\u0434\u0430 \u0438\u0441\u0442\u0435\u043A\u043B\u043E. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "\u767B\u5F55\u8EAB\u4EFD\u6821\u9A8C\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u3002": ["Identity verification failed. Sign in again.", "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043B\u0438\u0447\u043D\u043E\u0441\u0442\u0438 \u043D\u0435 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430. \u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0441\u043D\u043E\u0432\u0430."],
  "OpenAI \u7684\u767B\u5F55\u914D\u7F6E\u65E0\u6548\u3002": ["Invalid OpenAI sign-in configuration.", "\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u043A\u043E\u043D\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u044F \u0432\u0445\u043E\u0434\u0430 OpenAI."],
  "OpenAI \u8FD4\u56DE\u7684\u767B\u5F55\u51ED\u636E\u683C\u5F0F\u65E0\u6548\u3002": ["OpenAI returned malformed credentials.", "OpenAI \u0432\u0435\u0440\u043D\u0443\u043B \u0434\u0430\u043D\u043D\u044B\u0435 \u0432\u0445\u043E\u0434\u0430 \u0432 \u043D\u0435\u0432\u0435\u0440\u043D\u043E\u043C \u0444\u043E\u0440\u043C\u0430\u0442\u0435."],
  "OpenAI \u7684\u7B7E\u540D\u5BC6\u94A5\u683C\u5F0F\u65E0\u6548\u3002": ["Invalid OpenAI signing key format.", "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u043A\u043B\u044E\u0447\u0430 \u043F\u043E\u0434\u043F\u0438\u0441\u0438 OpenAI."],
  "OpenAI \u5F53\u524D\u672A\u63D0\u4F9B\u4F1A\u8BDD\u64A4\u9500\u5730\u5740\u3002": ["OpenAI did not provide a session revocation URL.", "OpenAI \u043D\u0435 \u043F\u0440\u0435\u0434\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u0430\u0434\u0440\u0435\u0441 \u0434\u043B\u044F \u043E\u0442\u0437\u044B\u0432\u0430 \u0441\u0435\u0441\u0441\u0438\u0438."],
  "\u8FDE\u63A5 OpenAI \u767B\u5F55\u670D\u52A1\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002": ["Could not reach OpenAI sign-in. Try again.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u043A \u0441\u043B\u0443\u0436\u0431\u0435 \u0432\u0445\u043E\u0434\u0430 OpenAI. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "\u767B\u5F55\u6388\u6743\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u3002": ["Authorization expired. Sign in again.", "\u0421\u0440\u043E\u043A \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u0438 \u0438\u0441\u0442\u0451\u043A. \u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0441\u043D\u043E\u0432\u0430."],
  "OpenAI \u767B\u5F55\u670D\u52A1\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002": ["OpenAI sign-in is unavailable. Try again later.", "\u0412\u0445\u043E\u0434 \u0447\u0435\u0440\u0435\u0437 OpenAI \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443 \u043F\u043E\u0437\u0436\u0435."],
  "OpenAI \u62D2\u7EDD\u4E86\u767B\u5F55\u6388\u6743\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u3002": ["OpenAI denied authorization. Sign in again.", "OpenAI \u043E\u0442\u043A\u043B\u043E\u043D\u0438\u043B \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044E. \u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0441\u043D\u043E\u0432\u0430."],
  "OpenAI \u767B\u5F55\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u6570\u636E\u3002": ["OpenAI sign-in returned invalid data.", "\u0421\u043B\u0443\u0436\u0431\u0430 \u0432\u0445\u043E\u0434\u0430 OpenAI \u0432\u0435\u0440\u043D\u0443\u043B\u0430 \u043D\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435."],
  "OpenAI \u8FD4\u56DE\u7684\u8EAB\u4EFD\u6216\u6388\u6743\u8303\u56F4\u7F3A\u5931\u3002": ["OpenAI did not return an identity or permissions.", "\u0412 \u043E\u0442\u0432\u0435\u0442\u0435 OpenAI \u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F \u0438\u043B\u0438 \u0441\u043F\u0438\u0441\u043A\u0430 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0439."],
  "OpenAI \u8FD4\u56DE\u7684\u7EED\u671F\u65F6\u95F4\u65E0\u6548\u3002": ["OpenAI returned an invalid renewal time.", "OpenAI \u0432\u0435\u0440\u043D\u0443\u043B \u043D\u0435\u0432\u0435\u0440\u043D\u043E\u0435 \u0432\u0440\u0435\u043C\u044F \u043F\u0440\u043E\u0434\u043B\u0435\u043D\u0438\u044F."],
  "\u4FDD\u5B58\u7684\u767B\u5F55\u6CE8\u518C\u4FE1\u606F\u65E0\u6548\u3002": ["Invalid saved sign-in registration.", "\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043D\u0435\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u044B."],
  "\u8BF7\u91CD\u65B0\u767B\u5F55\u4EE5\u7EED\u671F ChatGPT \u8FDE\u63A5\u3002": ["Sign in again to renew your ChatGPT connection.", "\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0441\u043D\u043E\u0432\u0430, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0434\u043B\u0438\u0442\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043A ChatGPT."],
  "OpenAI \u672A\u8FD4\u56DE\u66FF\u6362\u7EED\u671F\u51ED\u636E\u3002": ["OpenAI did not return a new refresh token.", "OpenAI \u043D\u0435 \u0432\u0435\u0440\u043D\u0443\u043B \u043D\u043E\u0432\u044B\u0439 \u0442\u043E\u043A\u0435\u043D \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F."],
  "\u7EED\u671F\u8FD4\u56DE\u7684\u8D26\u53F7\u4E0E\u5F53\u524D\u8FDE\u63A5\u4E0D\u4E00\u81F4\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u3002": ["The renewed account does not match the current connection. Sign in again.", "\u041F\u0440\u0438 \u043F\u0440\u043E\u0434\u043B\u0435\u043D\u0438\u0438 \u043F\u043E\u043B\u0443\u0447\u0435\u043D \u0434\u0440\u0443\u0433\u043E\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442. \u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0441\u043D\u043E\u0432\u0430."],
  "\u767B\u5F55\u6CE8\u518C\u4FE1\u606F\u7F3A\u5931\uFF0C\u8BF7\u91CD\u8BD5\u3002": ["Missing sign-in registration. Try again.", "\u041D\u0435\u0442 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u0432\u0445\u043E\u0434\u0430. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "\u767B\u5F55\u8FD4\u56DE\u7684\u6CE8\u518C\u8EAB\u4EFD\u4E0E\u9009\u62E9\u7684\u8FDE\u63A5\u4E0D\u4E00\u81F4\u3002": ["The registration does not match the selected connection.", "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044E\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u043C\u0443 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044E."],
  "\u767B\u5F55\u8FD4\u56DE\u7684\u8EAB\u4EFD\u51ED\u636E\u7F3A\u5931\u3002": ["Sign-in returned no identity token.", "\u041F\u0440\u0438 \u0432\u0445\u043E\u0434\u0435 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0435\u043D \u0442\u043E\u043A\u0435\u043D \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u0438."],
  "\u767B\u5F55\u8FD4\u56DE\u7684\u8D26\u53F7\u4E0E\u9009\u62E9\u7684\u8FDE\u63A5\u4E0D\u4E00\u81F4\u3002": ["The account does not match the selected connection.", "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u043C\u0443 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044E."],
  "\u8BCA\u65AD\u8BB0\u5F55\u8BFB\u53D6\u5931\u8D25\uFF0C\u5DF2\u4FDD\u7559\u539F\u6587\u4EF6\uFF1B\u65B0\u8BB0\u5F55\u4EC5\u5728\u672C\u6B21\u8FD0\u884C\u4E2D\u53EF\u7528\u3002": ["Could not read diagnostics. The original file is intact. New entries are available only until restart.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0443. \u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0444\u0430\u0439\u043B \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D. \u041D\u043E\u0432\u044B\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043E \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u043A\u0430."],
  "\u8BCA\u65AD\u8BB0\u5F55\u4FDD\u5B58\u5931\u8D25\uFF0C\u65B0\u8BB0\u5F55\u4EC5\u5728\u672C\u6B21\u8FD0\u884C\u4E2D\u53EF\u7528\u3002": ["Could not save diagnostics. New entries are available only until restart.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0443. \u041D\u043E\u0432\u044B\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043E \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u043A\u0430."],
  "\u8BCA\u65AD\u8BB0\u5F55\u683C\u5F0F\u65E0\u6548\uFF0C\u5DF2\u8DF3\u8FC7\u8BE5\u6761\u8BB0\u5F55\u3002": ["Skipped an invalid diagnostic entry.", "\u041F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u0430 \u0437\u0430\u043F\u0438\u0441\u044C \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0438 \u0441 \u043D\u0435\u0432\u0435\u0440\u043D\u044B\u043C \u0444\u043E\u0440\u043C\u0430\u0442\u043E\u043C."],
  "\u989D\u5EA6\u8FDE\u63A5\u5DF2\u5173\u95ED\u3002": ["Quota connection closed.", "\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441\u043E \u0441\u043B\u0443\u0436\u0431\u043E\u0439 \u043A\u0432\u043E\u0442 \u0437\u0430\u043A\u0440\u044B\u0442\u043E."],
  "\u8BF7\u9009\u62E9\u989D\u5EA6\u8D26\u53F7\u3002": ["Select a quota account.", "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043A\u0432\u043E\u0442\u044B."],
  "\u989D\u5EA6\u8D26\u53F7\u4E0D\u5B58\u5728\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002": ["Quota account not found. Refresh and try again.", "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043A\u0432\u043E\u0442\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "Codex \u989D\u5EA6\u8FDE\u63A5\u9000\u51FA\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002": ["Could not disconnect Codex quota. Try again.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u043A\u0432\u043E\u0442\u044B Codex. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "\u804A\u5929\u8D26\u53F7\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u786E\u8BA4\u5173\u8054\u3002": ["The chat account changed. Confirm the link again.", "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0447\u0430\u0442\u0430 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F. \u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0443 \u0437\u0430\u043D\u043E\u0432\u043E."],
  "\u989D\u5EA6\u8FDE\u63A5\u5DF2\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u65B0\u786E\u8BA4\u3002": ["The quota connection changed. Refresh and confirm again.", "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u043A\u0432\u043E\u0442\u044B \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0443 \u0437\u0430\u043D\u043E\u0432\u043E."],
  "\u8D26\u53F7\u6216\u989D\u5EA6\u8FDE\u63A5\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u786E\u8BA4\u5173\u8054\u3002": ["The account or quota connection changed. Confirm the link again.", "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0438\u043B\u0438 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u043A\u0432\u043E\u0442\u044B \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F. \u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0443 \u0437\u0430\u043D\u043E\u0432\u043E."],
  "\u672A\u627E\u5230\u53EF\u7528\u7684 Codex \u7A0B\u5E8F\u3002": ["No working Codex installation found.", "\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 \u0440\u0430\u0431\u043E\u0447\u0430\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 Codex."],
  "Codex \u989D\u5EA6\u67E5\u8BE2\u8D85\u65F6\u3002": ["Codex quota request timed out.", "\u0412\u0440\u0435\u043C\u044F \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u044F \u043A\u0432\u043E\u0442\u044B Codex \u0438\u0441\u0442\u0435\u043A\u043B\u043E."],
  "Codex \u989D\u5EA6\u8FDE\u63A5\u5DF2\u5173\u95ED\u3002": ["Codex quota connection closed.", "\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441\u043E \u0441\u043B\u0443\u0436\u0431\u043E\u0439 \u043A\u0432\u043E\u0442 Codex \u0437\u0430\u043A\u0440\u044B\u0442\u043E."],
  "Codex \u989D\u5EA6\u63A5\u53E3\u8FD4\u56DE\u4E86\u65E0\u6548\u6570\u636E\u3002": ["Codex returned invalid quota data.", "Codex \u0432\u0435\u0440\u043D\u0443\u043B \u043D\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043E \u043A\u0432\u043E\u0442\u0435."],
  "Codex \u62D2\u7EDD\u4E86\u989D\u5EA6\u67E5\u8BE2\u64CD\u4F5C\u3002": ["Codex denied the quota request.", "Codex \u043E\u0442\u043A\u043B\u043E\u043D\u0438\u043B \u0437\u0430\u043F\u0440\u043E\u0441 \u043A\u0432\u043E\u0442\u044B."],
  "\u989D\u5EA6\u5173\u8054\u8BB0\u5F55\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u672C\u673A\u5B58\u50A8\u540E\u91CD\u8BD5\u3002": ["Could not read quota links. Check local storage and try again.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0438 \u043A\u0432\u043E\u0442. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "\u989D\u5EA6\u5173\u8054\u8BB0\u5F55\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002": ["Could not save the quota link. Try again.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0443 \u043A\u0432\u043E\u0442\u044B. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "\u989D\u5EA6\u5173\u8054\u6807\u8BC6\u683C\u5F0F\u65E0\u6548\u3002": ["Invalid quota link ID.", "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0438 \u043A\u0432\u043E\u0442\u044B."],
  "\u989D\u5EA6\u5173\u8054\u6570\u91CF\u5DF2\u8FBE\u4E0A\u9650\u3002": ["Quota link limit reached.", "\u0414\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442 \u043F\u0440\u0435\u0434\u0435\u043B \u0447\u0438\u0441\u043B\u0430 \u043F\u0440\u0438\u0432\u044F\u0437\u043E\u043A \u043A\u0432\u043E\u0442."],
  "\u989D\u5EA6\u8D26\u53F7\u8BB0\u5F55\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u672C\u673A\u5B58\u50A8\u540E\u91CD\u8BD5\u3002": ["Could not read quota accounts. Check local storage and try again.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u044B \u043A\u0432\u043E\u0442. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "\u989D\u5EA6\u8D26\u53F7\u6807\u8BC6\u65E0\u6548\u3002": ["Invalid quota account ID.", "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430 \u043A\u0432\u043E\u0442\u044B."],
  "\u989D\u5EA6\u8D26\u53F7\u6570\u91CF\u5DF2\u8FBE\u4E0A\u9650\u3002": ["Quota account limit reached.", "\u0414\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442 \u043F\u0440\u0435\u0434\u0435\u043B \u0447\u0438\u0441\u043B\u0430 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u043E\u0432 \u043A\u0432\u043E\u0442."],
  "\u8BE5\u989D\u5EA6\u8D26\u53F7\u5DF2\u8FDE\u63A5\uFF0C\u8BF7\u9009\u62E9\u5DF2\u6709\u8FDE\u63A5\u3002": ["This quota account is already connected. Select the existing connection.", "\u042D\u0442\u043E\u0442 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0443\u0436\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435."],
  "\u989D\u5EA6\u670D\u52A1\u8FD4\u56DE\u7684\u6570\u636E\u683C\u5F0F\u65E0\u6548\u3002": ["The quota service returned malformed data.", "\u0421\u043B\u0443\u0436\u0431\u0430 \u043A\u0432\u043E\u0442 \u0432\u0435\u0440\u043D\u0443\u043B\u0430 \u0434\u0430\u043D\u043D\u044B\u0435 \u0432 \u043D\u0435\u0432\u0435\u0440\u043D\u043E\u043C \u0444\u043E\u0440\u043C\u0430\u0442\u0435."],
  "Codex \u989D\u5EA6\u8FDE\u63A5\u5DF2\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002": ["Codex quota connection lost. Reconnect.", "\u041F\u043E\u0442\u0435\u0440\u044F\u043D\u043E \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441\u043E \u0441\u043B\u0443\u0436\u0431\u043E\u0439 \u043A\u0432\u043E\u0442 Codex. \u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435\u0441\u044C \u0441\u043D\u043E\u0432\u0430."],
  "Codex \u767B\u5F55\u672A\u5B8C\u6210\uFF0C\u8BF7\u91CD\u8BD5\u3002": ["Codex sign-in incomplete. Try again.", "\u0412\u0445\u043E\u0434 \u0432 Codex \u043D\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "\u65E0\u6CD5\u8BFB\u53D6 Codex \u989D\u5EA6\u767B\u5F55\u72B6\u6001\u3002": ["Could not check the Codex quota sign-in status.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441 \u0432\u0445\u043E\u0434\u0430 \u0434\u043B\u044F \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u044F \u043A\u0432\u043E\u0442\u044B Codex."],
  "\u65E0\u6CD5\u542F\u52A8 Codex \u989D\u5EA6\u67E5\u8BE2\uFF0C\u8BF7\u68C0\u67E5 Codex CLI\u3002": ["Could not start a quota query. Check Codex CLI.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u043A\u0432\u043E\u0442\u044B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 Codex CLI."],
  "\u989D\u5EA6\u670D\u52A1\u672A\u63D0\u4F9B\u8D26\u53F7\u6807\u8BC6\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002": ["No account ID from the quota service. Refresh and try again.", "\u0421\u043B\u0443\u0436\u0431\u0430 \u043A\u0432\u043E\u0442 \u043D\u0435 \u0432\u0435\u0440\u043D\u0443\u043B\u0430 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "\u989D\u5EA6\u8D26\u53F7\u8BB0\u5F55\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002": ["Could not save the quota account. Try again.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u043A\u0432\u043E\u0442\u044B. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "Codex \u989D\u5EA6\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8FDE\u63A5\u540E\u5237\u65B0\u3002": ["Could not read Codex quota. Check the connection and refresh.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043A\u0432\u043E\u0442\u0443 Codex. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0438 \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0434\u0430\u043D\u043D\u044B\u0435."],
  "\u65E0\u6CD5\u8FDE\u63A5 Codex\u3002\u8BF7\u786E\u8BA4\u5DF2\u5B89\u88C5 Codex\uFF0C\u68C0\u67E5\u540E\u91CD\u8BD5\u3002": ["Could not connect to Codex. Check that Codex is installed and try again.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u043A Codex. \u0423\u0431\u0435\u0434\u0438\u0442\u0435\u0441\u044C, \u0447\u0442\u043E Codex \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D, \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443."],
  "ChatGPT \u8BA1\u5212\u7528\u91CF\u5DF2\u8FBE\u4E0A\u9650\uFF0C\u8BF7\u5728 ChatGPT \u8BBE\u7F6E\u4E2D\u7BA1\u7406\u7528\u91CF\u3002": ["Plan limit reached. Manage usage in ChatGPT settings.", "\u041B\u0438\u043C\u0438\u0442 \u0442\u0430\u0440\u0438\u0444\u0430 \u0438\u0441\u0447\u0435\u0440\u043F\u0430\u043D. \u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u0440\u0430\u0441\u0445\u043E\u0434\u043E\u043C \u043C\u043E\u0436\u043D\u043E \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 ChatGPT."],
  "ChatGPT \u6A21\u578B\u76EE\u5F55\u683C\u5F0F\u9519\u8BEF\u3002": ["Invalid ChatGPT model list.", "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u0441\u043F\u0438\u0441\u043A\u0430 \u043C\u043E\u0434\u0435\u043B\u0435\u0439 ChatGPT."],
  "ChatGPT \u6A21\u578B\u76EE\u5F55\u7F3A\u5C11\u6A21\u578B\u6807\u8BC6\u3002": ["Missing model ID in the ChatGPT catalog.", "\u0412 \u0441\u043F\u0438\u0441\u043A\u0435 \u043C\u043E\u0434\u0435\u043B\u0435\u0439 ChatGPT \u043D\u0435\u0442 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u0430 \u043C\u043E\u0434\u0435\u043B\u0438."]
};
function localizeError(message) {
  if (!message) return message;
  const connection = "\u8FDE\u63A5 DSH \u670D\u52A1\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002";
  if (messages[connection].includes(message)) message = connection;
  if (Object.hasOwn(messages, message)) return tr(message, ...messages[message]);
  const match = /^ChatGPT 请求失败（([^，）]+)(?:，字段 ([^）]+))?）。$/.exec(message);
  if (match) return tr(
    message,
    `ChatGPT request failed (${match[1]}${match[2] ? `, field ${match[2]}` : ""}).`,
    `\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0440\u043E\u0441\u0430 ChatGPT (${match[1]}${match[2] ? `, \u043F\u043E\u043B\u0435 ${match[2]}` : ""}).`
  );
  return message;
}

// src/client/quota-indicator.ts
function quotaIndicator(status, model) {
  const current = status.quota?.current;
  const snapshot = current?.snapshot;
  if (!snapshot) return { windows: [], message: current ? current.error != null ? localizeError(current.error) : tr("\u989D\u5EA6\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u5728\u63D2\u4EF6\u8BBE\u7F6E\u4E2D\u5237\u65B0\u3002", "Quota unavailable. Refresh it in the plugin settings.", "\u0414\u0430\u043D\u043D\u044B\u0435 \u043E \u043B\u0438\u043C\u0438\u0442\u0430\u0445 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0438\u0445 \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u043F\u043B\u0430\u0433\u0438\u043D\u0430.") : tr("\u8BF7\u5728\u63D2\u4EF6\u8BBE\u7F6E\u4E2D\u5173\u8054\u989D\u5EA6\u3002", "Link a quota account in the plugin settings.", "\u041F\u0440\u0438\u0432\u044F\u0436\u0438\u0442\u0435 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u043E\u0432 \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u043F\u043B\u0430\u0433\u0438\u043D\u0430.") };
  const modelBucket = model ? snapshot.buckets.find((bucket2) => bucket2.model === model || bucket2.id === model) : void 0;
  const shared = snapshot.buckets.find((bucket2) => bucket2.id === "codex");
  const only = snapshot.buckets.length === 1 && !snapshot.buckets[0].model ? snapshot.buckets[0] : void 0;
  const bucket = modelBucket ?? shared ?? only;
  if (!bucket) return { windows: [], message: tr("\u6682\u672A\u63D0\u4F9B\u5F53\u524D\u6A21\u578B\u7684\u989D\u5EA6\u3002", "Quota unavailable for this model.", "\u041B\u0438\u043C\u0438\u0442\u044B \u044D\u0442\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B."), updatedAt: snapshot.updatedAt };
  const windows = bucket.windows.map((window2) => ({
    label: windowLabel(window2.windowDurationMins),
    remaining: Math.round((100 - window2.usedPercent) * 10) / 10,
    ...window2.resetsAt === void 0 ? {} : { resetsAt: window2.resetsAt }
  }));
  const view = { windows, updatedAt: snapshot.updatedAt };
  if (windows.length) view.remaining = Math.min(...windows.map((window2) => window2.remaining));
  if (bucket.credits?.unlimited) view.credits = tr("\u79EF\u5206\u4E0D\u9650\u91CF", "Unlimited credits", "\u0411\u0435\u0437\u043B\u0438\u043C\u0438\u0442\u043D\u044B\u0435 \u043A\u0440\u0435\u0434\u0438\u0442\u044B");
  else if (bucket.credits?.balance !== void 0) view.credits = tr(`\u53EF\u7528\u79EF\u5206 ${bucket.credits.balance}`, `Available credits: ${bucket.credits.balance}`, `\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u043A\u0440\u0435\u0434\u0438\u0442\u043E\u0432: ${bucket.credits.balance}`);
  if (!windows.length && !view.credits) view.message = tr("\u6682\u672A\u63D0\u4F9B\u989D\u5EA6\u7A97\u53E3\u3002", "No quota periods available.", "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E \u043F\u0435\u0440\u0438\u043E\u0434\u0430\u0445 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043B\u0438\u043C\u0438\u0442\u043E\u0432.");
  if (current.state !== "ready") view.stale = true;
  return view;
}
function windowLabel(minutes) {
  if (minutes === 10080) return tr("\u6BCF\u5468", "Weekly", "\u0417\u0430 \u043D\u0435\u0434\u0435\u043B\u044E");
  return quotaDuration(minutes);
}
function quotaDuration(minutes) {
  if (minutes >= 1440 && minutes % 1440 === 0) return tr(`${minutes / 1440} \u5929`, `${minutes / 1440} d`, `${minutes / 1440} \u0434\u043D.`);
  if (minutes >= 60 && minutes % 60 === 0) return tr(`${minutes / 60} \u5C0F\u65F6`, `${minutes / 60} h`, `${minutes / 60} \u0447`);
  return tr(`${minutes} \u5206\u949F`, `${minutes} min`, `${minutes} \u043C\u0438\u043D`);
}
function formatQuotaTime(timestamp) {
  return new Date(timestamp).toLocaleString(getLocale(), {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
}

// src/client/Quota.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var secondary = "var(--dsw-alias-text-secondary)";
var border = "1px solid var(--dsw-alias-border-default, color-mix(in srgb, currentColor 14%, transparent))";
var row = { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" };
var hint = { fontSize: 12, lineHeight: 1.6, color: secondary, margin: 0 };
function Quota({ controller, status, pending, refreshing, error }) {
  (0, import_react2.useEffect)(() => controller.watchQuota(), [controller]);
  const [confirmation, setConfirmation] = (0, import_react2.useState)();
  const codex = status.quota?.codex;
  const accounts = status.quota?.accounts;
  const selectedId = status.quota?.selectedAccountId;
  const connecting = codex?.state === "connecting";
  const busy = Boolean(pending) || status.signingIn;
  const connected = Boolean(codex?.snapshot || codex?.email || codex?.state === "ready");
  (0, import_react2.useEffect)(() => {
    setConfirmation(void 0);
  }, [selectedId]);
  const bound = accounts?.find((account) => account.linkedToCurrent);
  const boundIndex = accounts?.findIndex((account) => account.linkedToCurrent) ?? -1;
  const activeAccount = status.accounts.find((account) => account.id === status.activeAccountId);
  const title = tr("\u8BA2\u9605\u989D\u5EA6", "Subscription quota", "\u041B\u0438\u043C\u0438\u0442\u044B \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0438");
  const chatEmail = activeAccount?.email ? ` ${activeAccount.email}` : "";
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { "aria-label": title, style: { borderTop: border, padding: "24px 0" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { ...row, justifyContent: "space-between", marginBottom: 16 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { style: { fontSize: 14, fontWeight: 600, margin: 0 }, children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Button, { size: "sm", variant: "ghost", disabled: busy || connecting || refreshing, onClick: () => {
        void controller.run("refreshQuota");
      }, children: refreshing ? tr("\u6B63\u5728\u5237\u65B0\u2026", "Refreshing\u2026", "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435\u2026") : tr("\u5237\u65B0\u989D\u5EA6", "Refresh quota", "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u043B\u0438\u043C\u0438\u0442\u044B") })
    ] }),
    error && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { role: "status", style: hint, children: localizeError(error) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "grid", gap: 12 }, children: [
      accounts && accounts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: row, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { htmlFor: "dsh-siwc-quota-account", style: { fontSize: 13 }, children: tr("\u989D\u5EA6\u8D26\u53F7", "Quota account", "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u043E\u0432") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "select",
          {
            id: "dsh-siwc-quota-account",
            value: selectedId ?? "",
            disabled: busy,
            onChange: (event) => {
              if (event.target.value) void controller.run("selectCodexQuota", event.target.value);
            },
            style: { color: "inherit", background: "var(--dsw-alias-bg-base, transparent)", border, borderRadius: 6, padding: "6px 10px", font: "inherit", minWidth: 180, maxWidth: "100%" },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "", disabled: true, children: tr("\u9009\u62E9\u989D\u5EA6\u8D26\u53F7", "Select a quota account", "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u043E\u0432") }),
              accounts.map((account, index) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("option", { value: account.id, children: [
                account.email ?? quotaAccount(index + 1),
                account.planType ? ` \xB7 ${account.planType}` : "",
                account.linkedToCurrent ? tr(" \xB7 \u5DF2\u5173\u8054", " \xB7 Linked", " \xB7 \u041F\u0440\u0438\u0432\u044F\u0437\u0430\u043D") : "",
                account.state === "connecting" ? tr(" \xB7 \u767B\u5F55\u4E2D", " \xB7 Signing in", " \xB7 \u0412\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F \u0432\u0445\u043E\u0434") : ""
              ] }, account.id))
            ]
          }
        )
      ] }),
      bound && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { style: hint, children: [
        tr(`\u5F53\u524D\u804A\u5929\u8D26\u53F7${chatEmail}\u5173\u8054\uFF1A`, `Current chat account${chatEmail} is linked to: `, `\u041A \u0442\u0435\u043A\u0443\u0449\u0435\u043C\u0443 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0443 \u0447\u0430\u0442\u0430${chatEmail} \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D: `),
        bound.email ?? quotaAccount(boundIndex + 1)
      ] }),
      !accounts && codex?.email && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { style: hint, children: [
        codex.email,
        codex.planType ? ` \xB7 ${codex.planType}` : ""
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: row, children: connecting ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Button, { size: "sm", disabled: Boolean(pending), onClick: () => {
        void controller.run("cancelCodexQuota");
      }, children: tr("\u53D6\u6D88\u767B\u5F55", "Cancel sign-in", "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u0445\u043E\u0434") }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          import_dsh_client_ui_primitives2.Button,
          {
            size: "sm",
            variant: "outline",
            disabled: busy,
            onClick: () => {
              void controller.run(accounts ? "addCodexQuota" : "connectCodexQuota");
            },
            children: tr("\u6DFB\u52A0\u989D\u5EA6\u8D26\u53F7", "Add quota account", "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u043E\u0432")
          }
        ),
        selectedId && !connected && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          import_dsh_client_ui_primitives2.Button,
          {
            size: "sm",
            variant: "ghost",
            disabled: busy,
            onClick: () => {
              void controller.run("connectCodexQuota");
            },
            children: tr("\u767B\u5F55\u6240\u9009\u8D26\u53F7", "Sign in to selected account", "\u0412\u043E\u0439\u0442\u0438 \u0432 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442")
          }
        ),
        connected && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          import_dsh_client_ui_primitives2.Button,
          {
            size: "sm",
            variant: "ghost",
            disabled: busy,
            onClick: () => {
              setConfirmation({ action: "disconnect", id: selectedId });
            },
            children: tr("\u9000\u51FA\u767B\u5F55", "Sign out", "\u0412\u044B\u0439\u0442\u0438")
          }
        ),
        selectedId && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          import_dsh_client_ui_primitives2.Button,
          {
            size: "sm",
            variant: "ghost",
            disabled: busy,
            onClick: () => {
              setConfirmation({ action: "remove", id: selectedId });
            },
            children: tr("\u5220\u9664\u8D26\u53F7", "Remove account", "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442")
          }
        )
      ] }) }),
      connecting && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { role: "status", style: hint, children: tr("\u8BF7\u5728\u6D4F\u89C8\u5668\u4E2D\u5B8C\u6210 Codex \u767B\u5F55\u3002", "Finish signing in to Codex in your browser.", "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u0432\u0445\u043E\u0434 \u0432 Codex \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.") }),
      !connected && !connecting && !accounts?.length && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: hint, children: tr("\u6DFB\u52A0\u989D\u5EA6\u8D26\u53F7\u540E\uFF0C\u53EF\u5C06\u5B83\u5173\u8054\u5230\u5F53\u524D\u804A\u5929\u8D26\u53F7\u3002", "After adding a quota account, you can link it to the current chat account.", "\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u043E\u0432, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u0435\u0433\u043E \u043A \u0442\u0435\u043A\u0443\u0449\u0435\u043C\u0443 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0443 \u0447\u0430\u0442\u0430.") }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(QuotaAssociation, { controller, status, busy: busy || Boolean(refreshing) }),
      codex?.snapshot && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Snapshot, { snapshot: codex.snapshot, label: tr("\u6240\u9009\u989D\u5EA6\u8D26\u53F7", "Selected quota account", "\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u043E\u0432") }),
      codex?.error && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { role: "status", style: hint, children: localizeError(codex.error) }),
      confirmation && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: row, role: "group", "aria-label": confirmation.action === "remove" ? tr("\u786E\u8BA4\u5220\u9664\u989D\u5EA6\u8D26\u53F7", "Confirm quota account removal", "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u043E\u0432") : tr("\u786E\u8BA4\u9000\u51FA\u989D\u5EA6\u8FDE\u63A5", "Confirm quota account sign-out", "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0432\u044B\u0445\u043E\u0434\u0430 \u0438\u0437 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u043E\u0432"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { ...hint, flex: "1 1 220px" }, children: confirmation.action === "remove" ? tr("\u5220\u9664\u6B64\u989D\u5EA6\u8D26\u53F7\u5E76\u89E3\u9664\u5B83\u7684\u5173\u8054\uFF1F", "Remove this quota account and unlink it?", "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u044D\u0442\u043E\u0442 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u043E\u0432 \u0438 \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0443?") : tr("\u9000\u51FA\u6B64\u989D\u5EA6\u8D26\u53F7\u5E76\u89E3\u9664\u5B83\u7684\u5173\u8054\uFF1F", "Sign out of this quota account and unlink it?", "\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u044D\u0442\u043E\u0433\u043E \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u043E\u0432 \u0438 \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0443?") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Button, { size: "sm", variant: "ghost", disabled: busy, onClick: () => {
          setConfirmation(void 0);
        }, children: tr("\u53D6\u6D88", "Cancel", "\u041E\u0442\u043C\u0435\u043D\u0430") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_dsh_client_ui_primitives2.Button, { size: "sm", variant: "outline", disabled: busy || confirmation.id !== selectedId, onClick: () => {
          const action = confirmation.action;
          const id = confirmation.id;
          setConfirmation(void 0);
          if (action === "remove" && id) void controller.run("removeCodexQuota", id);
          else if (action === "disconnect") void controller.run("disconnectCodexQuota");
        }, children: confirmation.action === "remove" ? tr("\u786E\u8BA4\u5220\u9664", "Confirm removal", "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0435") : tr("\u786E\u8BA4\u9000\u51FA", "Confirm sign-out", "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0432\u044B\u0445\u043E\u0434") })
      ] })
    ] })
  ] });
}
function Snapshot({ snapshot, label }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { "aria-label": label, style: { display: "grid", gap: 14 }, children: [
    snapshot.buckets.map((bucket) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "grid", gap: 10 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: row, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { fontSize: 13, fontWeight: 500 }, children: bucket.name ?? (bucket.id === "codex" ? "Codex" : bucket.id) }),
        bucket.planType && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: hint, children: bucket.planType })
      ] }),
      bucket.windows.map((window2, index) => {
        const remaining = Math.round((100 - window2.usedPercent) * 10) / 10;
        const period = quotaDuration(window2.windowDurationMins);
        const windowLabel2 = tr(`${period}\u989D\u5EA6`, `Quota for ${period}`, `\u041B\u0438\u043C\u0438\u0442 \u043D\u0430 ${period}`);
        const remainingLabel = tr(`\u5269\u4F59 ${remaining}%`, `${remaining}% left`, `\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ${remaining}%`);
        const reset = window2.resetsAt && dateTime(window2.resetsAt * 1e3);
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "grid", gap: 5 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { ...row, justifyContent: "space-between", fontSize: 12 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: windowLabel2 }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { fontVariantNumeric: "tabular-nums" }, children: remainingLabel })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "progress",
            {
              value: remaining,
              max: 100,
              "aria-label": tr(`${label} ${windowLabel2}${remainingLabel}`, `${label}, ${windowLabel2}: ${remainingLabel}`, `${label}, ${windowLabel2}: ${remainingLabel}`),
              style: { display: "block", width: "100%", height: 6, accentColor: "var(--dsw-alias-text-primary)" }
            }
          ),
          reset && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: hint, children: tr(`${reset}\u91CD\u7F6E`, `Resets: ${reset}`, `\u0421\u0431\u0440\u043E\u0441: ${reset}`) })
        ] }, index);
      }),
      bucket.credits && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: hint, children: creditsLabel(bucket.credits) }),
      !bucket.windows.length && !bucket.credits && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: hint, children: tr("\u6682\u672A\u63D0\u4F9B\u989D\u5EA6\u7A97\u53E3\u3002", "No quota periods available.", "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E \u043F\u0435\u0440\u0438\u043E\u0434\u0430\u0445 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043B\u0438\u043C\u0438\u0442\u043E\u0432.") })
    ] }, bucket.id)),
    !snapshot.buckets.length && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: hint, children: tr("\u670D\u52A1\u6682\u672A\u63D0\u4F9B\u989D\u5EA6\u6570\u636E\u3002", "The service has not provided quota data yet.", "\u0421\u0435\u0440\u0432\u0438\u0441 \u043F\u043E\u043A\u0430 \u043D\u0435 \u043F\u0440\u0435\u0434\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u0434\u0430\u043D\u043D\u044B\u0435 \u043E \u043B\u0438\u043C\u0438\u0442\u0430\u0445.") }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { style: hint, children: [
      tr("\u66F4\u65B0\u4E8E ", "Updated: ", "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E: "),
      dateTime(snapshot.updatedAt)
    ] })
  ] });
}
function quotaAccount(number) {
  return tr(`\u989D\u5EA6\u8D26\u53F7 ${number}`, `Quota account ${number}`, `\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043B\u0438\u043C\u0438\u0442\u043E\u0432 ${number}`);
}
function dateTime(timestamp) {
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime()) ? tr("\u65F6\u95F4\u5F85\u66F4\u65B0", "Time unavailable", "\u0412\u0440\u0435\u043C\u044F \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E") : date.toLocaleString(getLocale(), { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
}
function creditsLabel(credits) {
  if (credits.unlimited) return tr("\u79EF\u5206\u4E0D\u9650\u91CF", "Unlimited credits", "\u0411\u0435\u0437\u043B\u0438\u043C\u0438\u0442\u043D\u044B\u0435 \u043A\u0440\u0435\u0434\u0438\u0442\u044B");
  if (credits.balance !== void 0) return tr(`\u53EF\u7528\u79EF\u5206\uFF1A${credits.balance}`, `Available credits: ${credits.balance}`, `\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u043A\u0440\u0435\u0434\u0438\u0442\u043E\u0432: ${credits.balance}`);
  return tr("\u79EF\u5206\u4F59\u989D\u6682\u672A\u63D0\u4F9B", "Credit balance unavailable", "\u0411\u0430\u043B\u0430\u043D\u0441 \u043A\u0440\u0435\u0434\u0438\u0442\u043E\u0432 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D");
}

// src/client/ContextWindow.tsx
var import_react3 = require("react");
var import_dsh_client_ui_primitives3 = require("@deepseek-ai/dsh-client-ui-primitives");
var import_jsx_runtime3 = require("react/jsx-runtime");
var hint2 = { margin: 0, fontSize: 12, lineHeight: 1.6, color: "var(--dsw-alias-text-secondary)" };
var row2 = { display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 };
function ContextWindow({ accountId, model, controller, busy }) {
  const [value, setValue] = (0, import_react3.useState)(model.contextWindowOverride?.toString() ?? "");
  const trimmed = value.trim();
  const number = /^\d+$/.test(trimmed) ? Number(trimmed) : NaN;
  const valid = Number.isSafeInteger(number) && number > 0;
  const aboveMaximum = valid && model.maxContextWindow !== void 0 && number > model.maxContextWindow;
  const invalid = trimmed.length > 0 && (!valid || aboveMaximum);
  const changed = valid && number !== model.contextWindowOverride;
  const save = (contextWindow) => {
    void controller.run("setContextWindow", { accountId, modelId: model.id, contextWindow });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { display: "grid", gap: 10, margin: "16px 0" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("label", { htmlFor: "dsh-siwc-context-window", children: tr("\u4E0A\u4E0B\u6587\u7A97\u53E3\uFF08token\uFF09", "Context window (tokens)", "\u041E\u043A\u043D\u043E \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430 (\u0432 \u0442\u043E\u043A\u0435\u043D\u0430\u0445)") }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: row2, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "input",
        {
          id: "dsh-siwc-context-window",
          type: "text",
          inputMode: "numeric",
          value,
          placeholder: model.defaultContextWindow?.toString() ?? tr("\u4F7F\u7528\u670D\u52A1\u7AEF\u9ED8\u8BA4\u503C", "Use server default", "\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435"),
          disabled: busy,
          "aria-invalid": invalid,
          "aria-describedby": "dsh-siwc-context-details",
          onChange: (event) => {
            setValue(event.target.value);
          },
          style: {
            color: "inherit",
            background: "var(--dsw-alias-bg-base, transparent)",
            border: "1px solid var(--dsw-alias-border-default, color-mix(in srgb, currentColor 14%, transparent))",
            borderRadius: 6,
            padding: "6px 10px",
            font: "inherit",
            flex: "1 1 200px",
            minWidth: 0
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_dsh_client_ui_primitives3.Button, { size: "sm", variant: "outline", disabled: busy || !changed || invalid, onClick: () => {
        save(number);
      }, children: tr("\u4FDD\u5B58", "Save", "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        import_dsh_client_ui_primitives3.Button,
        {
          size: "sm",
          variant: "ghost",
          disabled: busy || model.contextWindowOverride === void 0,
          onClick: () => {
            save(null);
          },
          children: tr("\u6062\u590D\u9ED8\u8BA4", "Restore default", "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C")
        }
      )
    ] }),
    invalid && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { role: "alert", style: hint2, children: aboveMaximum ? tr(`\u8BF7\u8F93\u5165\u4E0D\u8D85\u8FC7 ${model.maxContextWindow.toLocaleString()} \u7684\u6570\u503C\u3002`, `Enter a value no greater than ${model.maxContextWindow.toLocaleString()}.`, `\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043D\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 ${model.maxContextWindow.toLocaleString()}.`) : tr("\u8BF7\u8F93\u5165\u6B63\u6574\u6570 token \u6570\u3002", "Enter a positive whole number of tokens.", "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0446\u0435\u043B\u043E\u0435 \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u0442\u043E\u043A\u0435\u043D\u043E\u0432.") }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { id: "dsh-siwc-context-details", style: { display: "grid", gap: 4 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { style: hint2, children: [
        tr("\u5F53\u524D\uFF1A", "Current: ", "\u0422\u0435\u043A\u0443\u0449\u0435\u0435: "),
        tokens(model.contextWindow),
        " \xB7 ",
        tr("\u9ED8\u8BA4\uFF1A", "Default: ", "\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E: "),
        tokens(model.defaultContextWindow),
        " \xB7 ",
        tr("\u6700\u5927\uFF1A", "Maximum: ", "\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C: "),
        tokens(model.maxContextWindow)
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { style: hint2, children: tr("\u4FDD\u5B58\u540E\uFF0C\u540E\u7EED\u8BF7\u6C42\u7684\u4E0A\u4E0B\u6587\u8BA1\u7B97\u4E0E\u81EA\u52A8\u538B\u7F29\u4F7F\u7528\u65B0\u503C\u3002\u5B9E\u9645\u5BB9\u91CF\u7531\u670D\u52A1\u7AEF\u51B3\u5B9A\u3002", "After you save, future requests will use the new value for context calculations and automatic compaction. The server determines the actual capacity.", "\u041F\u043E\u0441\u043B\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u043D\u043E\u0432\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0431\u0443\u0434\u0435\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0434\u043B\u044F \u0440\u0430\u0441\u0447\u0451\u0442\u0430 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430 \u0438 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0441\u0436\u0430\u0442\u0438\u044F \u0432 \u043F\u043E\u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0445 \u0437\u0430\u043F\u0440\u043E\u0441\u0430\u0445. \u0424\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u0430\u0437\u043C\u0435\u0440 \u043E\u043A\u043D\u0430 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442 \u0441\u0435\u0440\u0432\u0435\u0440.") })
    ] })
  ] });
}
function tokens(value) {
  return value === void 0 ? tr("\u672A\u77E5", "Unknown", "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E") : value.toLocaleString();
}

// src/client/Diagnostics.tsx
var import_react4 = require("react");
var import_dsh_client_ui_primitives4 = require("@deepseek-ai/dsh-client-ui-primitives");

// src/diagnostics/export.ts
function isNonNegativeInt(value) {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}
function isSentRequest(record) {
  if (record.sent !== void 0) return record.sent;
  return !(record.transport.length > 0 && record.transport.every((item) => item.mode === "not-started"));
}
function hasActiveFilter(filter) {
  if (!filter) return false;
  return Boolean(
    filter.category && filter.category !== "all" || filter.model && filter.model !== "all" || filter.reason && filter.reason !== "all"
  );
}
function filterDiagnosticsRecords(records, filter) {
  if (!hasActiveFilter(filter)) return [...records];
  return records.filter(
    (record) => (!filter?.category || filter.category === "all" || record.category === filter.category) && (!filter?.model || filter.model === "all" || record.model === filter.model) && (!filter?.reason || filter.reason === "all" || record.transport.some((t) => t.reason === filter.reason))
  );
}
function findReconnectBaseline(current, records) {
  if (current.baselineRequestId) {
    const exact = records.find((item) => item.id === current.baselineRequestId && item.id !== current.id);
    if (exact) return exact;
  }
  if (!current.sessionKey) return void 0;
  let best;
  for (const item of records) {
    if (item.id === current.id || item.sessionKey !== current.sessionKey || item.startedAt > current.startedAt) continue;
    if (!best || item.startedAt > best.startedAt) best = item;
  }
  return best;
}
function summarizeDiagnosticsRecords(records) {
  const groups = /* @__PURE__ */ new Map();
  const writes = /* @__PURE__ */ new Map();
  const reasons2 = /* @__PURE__ */ new Map();
  for (const record of records) {
    const group = groups.get(record.category) ?? {
      category: record.category,
      requests: 0,
      measuredRequests: 0,
      failed: 0,
      inputTokens: 0,
      cachedTokens: 0,
      outputTokens: 0,
      durationMs: 0
    };
    group.requests++;
    group.failed += Number(record.outcome !== "completed");
    group.durationMs += record.durationMs;
    group.outputTokens += record.outputTokens ?? 0;
    if (record.inputTokens !== void 0 && record.cachedTokens !== void 0) {
      group.measuredRequests++;
      group.inputTokens += record.inputTokens;
      group.cachedTokens += record.cachedTokens;
    }
    groups.set(record.category, group);
    if (isSentRequest(record)) {
      const aggregate = writes.get(record.category) ?? { sent: 0, measured: 0, total: 0 };
      aggregate.sent++;
      const write = recordCacheWriteTokens(record);
      if (recordOtherInputTokens(record) !== void 0 && write !== void 0) {
        aggregate.measured++;
        aggregate.total += write;
      }
      writes.set(record.category, aggregate);
    }
    for (const reason of new Set(record.transport.map((decision) => decision.reason))) {
      reasons2.set(reason, (reasons2.get(reason) ?? 0) + 1);
    }
  }
  for (const [category, aggregate] of writes) {
    if (aggregate.sent === aggregate.measured) groups.get(category).cacheWriteTokens = aggregate.total;
  }
  return {
    groups: [...groups.values()],
    reasons: [...reasons2].map(([reason, requests]) => ({ reason, requests })),
    metrics: unifiedMetrics(records)
  };
}
function recordCacheWriteTokens(record) {
  if (record.cacheWriteIncomplete) return void 0;
  return record.cacheWriteTokens ?? record.metering?.reportedCacheWriteTokens;
}
function recordOtherInputTokens(record) {
  if (record.metering && (record.metering.usage !== "reported" || record.metering.cache !== "zero" && record.metering.cache !== "positive")) {
    return void 0;
  }
  const input = record.inputTokens ?? record.metering?.reportedInputTokens;
  const cached = record.cachedTokens ?? record.metering?.reportedCachedTokens;
  const write = recordCacheWriteTokens(record);
  if (!isNonNegativeInt(input) || !isNonNegativeInt(cached) || !isNonNegativeInt(write)) return void 0;
  if (cached + write > input) return void 0;
  return input - cached - write;
}
function unifiedMetrics(records) {
  let sentRequests = 0;
  let measuredRequests = 0;
  let totalInputTokens = 0;
  let cachedTokens = 0;
  let cacheWriteTokens = 0;
  let otherSum = 0;
  let completeThreeCount = 0;
  let missingCacheSamples = 0;
  for (const record of records) {
    const sent = isSentRequest(record);
    if (!sent) continue;
    sentRequests++;
    const meteringValid = !record.metering || record.metering.usage === "reported" && (record.metering.cache === "zero" || record.metering.cache === "positive");
    const input = record.inputTokens ?? record.metering?.reportedInputTokens;
    const cached = record.cachedTokens ?? record.metering?.reportedCachedTokens;
    const write = recordCacheWriteTokens(record);
    if (meteringValid && isNonNegativeInt(input) && isNonNegativeInt(cached) && cached <= input) {
      measuredRequests++;
      totalInputTokens += input;
      cachedTokens += cached;
      if (isNonNegativeInt(write) && cached + write <= input) {
        cacheWriteTokens += write;
        otherSum += input - cached - write;
        completeThreeCount++;
      }
    } else if (sent) {
      missingCacheSamples++;
    }
  }
  return {
    ...totalInputTokens > 0 ? { cacheReadRate: cachedTokens / totalInputTokens } : {},
    ...sentRequests > 0 ? { meteringCoverageRate: measuredRequests / sentRequests } : {},
    totalInputTokens,
    cachedTokens,
    ...sentRequests > 0 && completeThreeCount === sentRequests ? { cacheWriteTokens } : {},
    ...sentRequests > 0 && completeThreeCount === sentRequests ? { otherInputTokens: otherSum } : {},
    missingCacheSamples
  };
}
function projectSnapshot(snapshot, filter) {
  const safe = diagnosticSnapshotSchema.parse(snapshot);
  const records = filterDiagnosticsRecords(safe.records ?? safe.recent, filter).sort((a, b) => b.startedAt - a.startedAt || b.id.localeCompare(a.id));
  const summary = summarizeDiagnosticsRecords(records);
  const since = records.length ? Math.min(...records.map((r) => r.startedAt)) : void 0;
  return {
    retained: records.length,
    limit: safe.limit,
    ...since !== void 0 ? { since } : {},
    ...safe.storageError ? { storageError: safe.storageError } : {},
    groups: summary.groups,
    reasons: summary.reasons,
    recent: records.slice(0, 30),
    records,
    metrics: summary.metrics,
    models: [...new Set(records.map((record) => record.model))].sort()
  };
}
function exportDiagnosticsJson(snapshot, filter) {
  const safe = projectSnapshot(snapshot, filter);
  const until = safe.records.length ? Math.max(...safe.records.map((record) => record.startedAt + record.durationMs)) : safe.since;
  return JSON.stringify({
    schemaVersion: 1,
    timeRange: {
      ...safe.since !== void 0 ? { since: safe.since } : {},
      ...until !== void 0 ? { until } : {}
    },
    metrics: safe.metrics,
    snapshot: safe
  }, null, 2);
}
function csvCell(value) {
  if (value === void 0) return "";
  const text = String(value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}
function exportDiagnosticsCsv(snapshot, filter) {
  const safe = projectSnapshot(snapshot, filter);
  const headers = [
    "schemaVersion",
    "id",
    "startedAt",
    "category",
    "model",
    "outcome",
    "durationMs",
    "inputTokens",
    "cachedTokens",
    "cacheWriteTokens",
    "otherInputTokens",
    "outputTokens",
    "transportMode",
    "transportReason",
    "cacheDiagnosticStatus",
    "cacheDiagnosticReason",
    "firstContentMs",
    "firstTextMs",
    "replayNativeBlocks",
    "replayTotalBlocks",
    "sent"
  ];
  const rows = [headers.join(",")];
  for (const record of safe.records) {
    const lastTransport = record.transport.at(-1);
    const other = recordOtherInputTokens(record);
    const row5 = [
      1,
      record.id,
      record.startedAt,
      record.category,
      record.model,
      record.outcome,
      record.durationMs,
      record.inputTokens,
      record.cachedTokens,
      recordCacheWriteTokens(record),
      other,
      record.outputTokens,
      lastTransport?.mode,
      lastTransport?.reason,
      record.server?.cacheDiagnostics?.status,
      record.server?.cacheDiagnostics?.reason,
      record.timings?.firstContentMs,
      record.timings?.firstTextMs,
      record.replay?.nativeBlocks,
      record.replay?.totalBlocks,
      String(isSentRequest(record))
    ].map(csvCell);
    rows.push(row5.join(","));
  }
  return rows.join("\n");
}

// src/client/diagnostic-explanation.ts
var connectionCauses = {
  get "first-use"() {
    return tr("\u9996\u6B21\u4F7F\u7528", "First use", "\u041F\u0435\u0440\u0432\u043E\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435");
  },
  get "idle-expired"() {
    return tr("\u7A7A\u95F2\u671F\u9650\u5230\u671F", "Idle timeout", "\u0418\u0441\u0442\u0435\u043A\u043B\u043E \u0432\u0440\u0435\u043C\u044F \u043F\u0440\u043E\u0441\u0442\u043E\u044F");
  },
  get "capacity-evicted"() {
    return tr("\u8FDE\u63A5\u5BB9\u91CF\u56DE\u6536", "Connection pool at capacity", "\u0414\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442 \u043B\u0438\u043C\u0438\u0442 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0439 \u0432 \u043F\u0443\u043B\u0435");
  },
  get "credential-rotated"() {
    return tr("\u51ED\u636E\u8F6E\u6362", "Credentials rotated", "\u0421\u043C\u0435\u043D\u0430 \u0443\u0447\u0451\u0442\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445");
  },
  get invalidated() {
    return tr("\u8FDE\u63A5\u5931\u6548\u6E05\u7406", "Invalid connection removed", "\u0423\u0434\u0430\u043B\u0435\u043D\u043E \u043D\u0435\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435");
  },
  get cancelled() {
    return tr("\u4E0A\u6B21\u751F\u6210\u88AB\u505C\u6B62", "Previous generation stopped", "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u044F \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430");
  },
  get "remote-closed"() {
    return tr("\u8FDC\u7AEF\u5173\u95ED", "Closed by remote host", "\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u043E \u0443\u0434\u0430\u043B\u0451\u043D\u043D\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u043E\u0439");
  },
  get "socket-error"() {
    return tr("\u8FDE\u63A5\u9519\u8BEF", "Connection error", "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  },
  get timeout() {
    return tr("\u8FDE\u63A5\u8D85\u65F6", "Connection timed out", "\u0418\u0441\u0442\u0435\u043A\u043B\u043E \u0432\u0440\u0435\u043C\u044F \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u044F \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  },
  get "send-failed"() {
    return tr("\u53D1\u9001\u5931\u8D25", "Send failed", "\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438");
  },
  get "handshake-failed"() {
    return tr("\u63E1\u624B\u5931\u8D25", "Handshake failed", "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  },
  get "request-failed"() {
    return tr("\u4E0A\u6B21\u8BF7\u6C42\u5931\u8D25", "Previous request failed", "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0433\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430");
  },
  get "duplicate-idle"() {
    return tr("\u540C\u4F1A\u8BDD\u591A\u4F59\u7A7A\u95F2\u8FDE\u63A5", "Extra idle connection in this session", "\u041B\u0438\u0448\u043D\u0435\u0435 \u043D\u0435\u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0432 \u044D\u0442\u043E\u043C \u0441\u0435\u0430\u043D\u0441\u0435");
  },
  get "concurrent-call"() {
    return tr("\u540C\u4F1A\u8BDD\u5E76\u53D1\u8BF7\u6C42", "Concurrent request in this session", "\u041F\u0430\u0440\u0430\u043B\u043B\u0435\u043B\u044C\u043D\u044B\u0439 \u0437\u0430\u043F\u0440\u043E\u0441 \u0432 \u044D\u0442\u043E\u043C \u0441\u0435\u0430\u043D\u0441\u0435");
  },
  get "planned-rotation"() {
    return tr("\u8FDE\u63A5\u5BFF\u547D\u4E3B\u52A8\u8F6E\u6362", "Scheduled connection renewal", "\u041F\u043B\u0430\u043D\u043E\u0432\u043E\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  },
  get "connection-limit"() {
    return tr("\u8FBE\u5230\u670D\u52A1\u7AEF\u8FDE\u63A5\u65F6\u957F\u4E0A\u9650", "Server connection lifetime limit reached", "\u0414\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044B\u0439 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C \u043F\u0440\u0435\u0434\u0435\u043B \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  },
  get "health-check-failed"() {
    return tr("\u8FDE\u63A5\u63A2\u6D3B\u5931\u8D25", "Connection health check failed", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u044C \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  },
  get unknown() {
    return tr("\u539F\u56E0\u672A\u8BB0\u5F55", "Reason not recorded", "\u041F\u0440\u0438\u0447\u0438\u043D\u0430 \u043D\u0435 \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u0430");
  }
};
var disconnectCauses = {
  get "handshake-failed"() {
    return tr("\u63E1\u624B\u5931\u8D25", "Handshake failed", "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  },
  get "remote-closed"() {
    return tr("\u8FDC\u7AEF\u5173\u95ED", "Closed by remote host", "\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u043E \u0443\u0434\u0430\u043B\u0451\u043D\u043D\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u043E\u0439");
  },
  get "socket-error"() {
    return tr("\u8FDE\u63A5\u9519\u8BEF", "Connection error", "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  },
  get timeout() {
    return tr("\u8FDE\u63A5\u8D85\u65F6", "Connection timed out", "\u0418\u0441\u0442\u0435\u043A\u043B\u043E \u0432\u0440\u0435\u043C\u044F \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u044F \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  },
  get "send-failed"() {
    return tr("\u53D1\u9001\u5931\u8D25", "Send failed", "\u041E\u0448\u0438\u0431\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438");
  },
  get "health-check-failed"() {
    return tr("\u8FDE\u63A5\u63A2\u6D3B\u5931\u8D25", "Connection health check failed", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u044C \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  },
  get "connection-limit"() {
    return tr("\u8FBE\u5230\u8FDE\u63A5\u65F6\u957F\u4E0A\u9650", "Connection lifetime limit reached", "\u0414\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442 \u043F\u0440\u0435\u0434\u0435\u043B \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  }
};
var durabilityLabels = {
  get "no-candidate"() {
    return tr("\u6CA1\u6709\u53EF\u7EED\u63A5\u7684\u524D\u5E8F\u54CD\u5E94", "No previous response to continue from", "\u041D\u0435\u0442 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0433\u043E \u043E\u0442\u0432\u0435\u0442\u0430 \u0434\u043B\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D\u0438\u044F");
  },
  get "session-missing"() {
    return tr("\u672A\u627E\u5230\u4F1A\u8BDD", "Session not found", "\u0421\u0435\u0430\u043D\u0441 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
  },
  get "flush-failed"() {
    return tr("\u4F1A\u8BDD\u5386\u53F2\u4FDD\u5B58\u5931\u8D25", "Failed to save session history", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u0441\u0435\u0430\u043D\u0441\u0430");
  },
  get "history-mismatch"() {
    return tr("\u524D\u5E8F\u54CD\u5E94\u4E0E\u5F53\u524D\u5386\u53F2\u4E0D\u5339\u914D", "Previous response does not match the current history", "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043E\u0442\u0432\u0435\u0442 \u043D\u0435 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0438\u0441\u0442\u043E\u0440\u0438\u0438");
  },
  get confirmed() {
    return tr("\u524D\u5E8F\u54CD\u5E94\u5DF2\u786E\u8BA4\u4FDD\u5B58", "Previous response confirmed saved", "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0433\u043E \u043E\u0442\u0432\u0435\u0442\u0430 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u043E");
  },
  get error() {
    return tr("\u5386\u53F2\u786E\u8BA4\u8BFB\u53D6\u5931\u8D25", "Failed to read history for verification", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438");
  }
};
var failureLabels = {
  get "rate-limit"() {
    return tr("\u7528\u91CF\u6216\u901F\u7387\u9650\u5236", "Usage or rate limit", "\u041B\u0438\u043C\u0438\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F \u0438\u043B\u0438 \u0447\u0430\u0441\u0442\u043E\u0442\u044B \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432");
  },
  get authentication() {
    return tr("\u8BA4\u8BC1\u5931\u8D25", "Authentication failed", "\u041E\u0448\u0438\u0431\u043A\u0430 \u0430\u0443\u0442\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u0438");
  },
  get "context-limit"() {
    return tr("\u4E0A\u4E0B\u6587\u9650\u5236", "Context limit", "\u041B\u0438\u043C\u0438\u0442 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430");
  },
  get "previous-response"() {
    return tr("\u524D\u5E8F\u54CD\u5E94\u4E0D\u53EF\u7528", "Previous response unavailable", "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043E\u0442\u0432\u0435\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D");
  },
  get other() {
    return tr("\u5176\u4ED6\u670D\u52A1\u7AEF\u9519\u8BEF", "Other server error", "\u0414\u0440\u0443\u0433\u0430\u044F \u043E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430");
  }
};
var serverStatuses = {
  get completed() {
    return tr("\u5B8C\u6210", "Completed", "\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E");
  },
  get failed() {
    return tr("\u5931\u8D25", "Failed", "\u041E\u0448\u0438\u0431\u043A\u0430");
  },
  get incomplete() {
    return tr("\u672A\u5B8C\u6210", "Incomplete", "\u041D\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E");
  },
  get cancelled() {
    return tr("\u53D6\u6D88", "Cancelled", "\u041E\u0442\u043C\u0435\u043D\u0435\u043D\u043E");
  },
  get in_progress() {
    return tr("\u751F\u6210\u4E2D", "Generating", "\u0418\u0434\u0451\u0442 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u044F");
  }
};
var cacheDiagnosticStatuses = {
  get cache_hit() {
    return tr("\u547D\u4E2D", "Hit", "\u041F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0435");
  },
  get cache_miss() {
    return tr("\u672A\u547D\u4E2D", "Miss", "\u041F\u0440\u043E\u043C\u0430\u0445");
  },
  get comparison_response_not_found() {
    return tr("\u6BD4\u8F83\u57FA\u7EBF\u54CD\u5E94\u672A\u627E\u5230", "Baseline response not found", "\u0411\u0430\u0437\u043E\u0432\u044B\u0439 \u043E\u0442\u0432\u0435\u0442 \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
  },
  get unavailable() {
    return tr("\u4E0D\u53EF\u7528", "Unavailable", "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E");
  }
};
var cacheDiagnosticReasons = {
  get model() {
    return tr("\u6A21\u578B\u53D8\u66F4", "Model changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0430\u0441\u044C \u043C\u043E\u0434\u0435\u043B\u044C");
  },
  get service_tier() {
    return tr("\u670D\u52A1\u6863\u4F4D\u53D8\u66F4", "Service tier changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u044F");
  },
  get tools() {
    return tr("\u5DE5\u5177\u5B9A\u4E49\u53D8\u66F4", "Tool definitions changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0438\u0441\u044C \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u044F \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432");
  },
  get reasoning_effort() {
    return tr("\u63A8\u7406\u5F3A\u5EA6\u53D8\u66F4", "Reasoning effort changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0430\u0441\u044C \u0433\u043B\u0443\u0431\u0438\u043D\u0430 \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u0439");
  },
  get format() {
    return tr("\u8F93\u51FA\u683C\u5F0F\u53D8\u66F4", "Output format changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u0444\u043E\u0440\u043C\u0430\u0442 \u0432\u044B\u0432\u043E\u0434\u0430");
  },
  get response_format() {
    return tr("\u8F93\u51FA\u683C\u5F0F\u53D8\u66F4", "Output format changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u0444\u043E\u0440\u043C\u0430\u0442 \u0432\u044B\u0432\u043E\u0434\u0430");
  },
  get verbosity() {
    return tr("\u8BE6\u7565\u8BBE\u7F6E\u53D8\u66F4", "Verbosity changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0430\u0441\u044C \u0434\u0435\u0442\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u043E\u0442\u0432\u0435\u0442\u0430");
  },
  get compaction() {
    return tr("\u5386\u53F2\u538B\u7F29", "History compacted", "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u0441\u0436\u0430\u0442\u0430");
  },
  get prefix_mismatch() {
    return tr("\u524D\u7F00\u4E0D\u5339\u914D", "Prefix mismatch", "\u041F\u0440\u0435\u0444\u0438\u043A\u0441 \u043D\u0435 \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u0435\u0442");
  },
  get ttl_expired() {
    return tr("\u7F13\u5B58\u671F\u9650\u5230\u671F", "Cache expired", "\u0418\u0441\u0442\u0451\u043A \u0441\u0440\u043E\u043A \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0432 \u043A\u044D\u0448\u0435");
  },
  get cache_evicted() {
    return tr("\u7F13\u5B58\u5DF2\u6DD8\u6C70", "Cache entry evicted", "\u0417\u0430\u043F\u0438\u0441\u044C \u0432\u044B\u0442\u0435\u0441\u043D\u0435\u043D\u0430 \u0438\u0437 \u043A\u044D\u0448\u0430");
  },
  get unknown() {
    return tr("\u5176\u4ED6\u6216\u672A\u77E5\u539F\u56E0", "Other or unknown reason", "\u0414\u0440\u0443\u0433\u0430\u044F \u0438\u043B\u0438 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430\u044F \u043F\u0440\u0438\u0447\u0438\u043D\u0430");
  }
};
var replayReasonLabels = {
  get intact() {
    return tr("\u5B8C\u6574\u4FDD\u7559", "Fully preserved", "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E");
  },
  get edited() {
    return tr("\u5185\u5BB9\u5DF2\u7F16\u8F91", "Content edited", "\u0421\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u043E");
  },
  get compacted() {
    return tr("\u5DF2\u538B\u7F29\u88C1\u526A", "Compacted or trimmed", "\u0421\u0436\u0430\u0442\u043E \u0438\u043B\u0438 \u043E\u0431\u0440\u0435\u0437\u0430\u043D\u043E");
  },
  get reordered() {
    return tr("\u987A\u5E8F\u5DF2\u8C03\u6574", "Reordered", "\u0418\u0437\u043C\u0435\u043D\u0451\u043D \u043F\u043E\u0440\u044F\u0434\u043E\u043A");
  },
  get "scope-changed"() {
    return tr("\u6388\u6743\u57DF\u5DF2\u53D8\u5316", "Authorization scope changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0430\u0441\u044C \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u0438");
  },
  get "model-changed"() {
    return tr("\u6A21\u578B\u5DF2\u53D8\u5316", "Model changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0430\u0441\u044C \u043C\u043E\u0434\u0435\u043B\u044C");
  },
  get "missing-metadata"() {
    return tr("\u7F3A\u5C11\u539F\u751F\u5143\u6570\u636E", "Native metadata missing", "\u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0442 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0435 \u043C\u0435\u0442\u0430\u0434\u0430\u043D\u043D\u044B\u0435");
  }
};
var systemPromptSourceLabels = {
  get "system-field"() {
    return tr("\u9876\u5C42\u6307\u4EE4\u5B57\u6BB5", "Top-level instructions field", "\u041F\u043E\u043B\u0435 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0439 \u0432\u0435\u0440\u0445\u043D\u0435\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F");
  },
  get "leading-message"() {
    return tr("\u524D\u5BFC\u5F00\u53D1\u8005\u6D88\u606F", "Leading developer message", "\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u0430");
  },
  get "in-history"() {
    return tr("\u5386\u53F2\u5185\u5F00\u53D1\u8005\u6D88\u606F", "Developer message in history", "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A\u0430 \u0432 \u0438\u0441\u0442\u043E\u0440\u0438\u0438");
  },
  get none() {
    return tr("\u65E0\u7CFB\u7EDF\u6307\u4EE4", "No system instructions", "\u041D\u0435\u0442 \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u0445 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0439");
  }
};
function diagnosticExplanation(record) {
  const evidence = routingEvidence(record);
  if (record.durability) {
    const confirmation = record.durability;
    evidence.push(tr(
      `\u6301\u4E45\u5316\u786E\u8BA4\uFF1A${durabilityLabels[confirmation.reason]} \xB7 \u5019\u9009 ${confirmation.candidates} \u4E2A / \u786E\u8BA4 ${confirmation.confirmed} \u4E2A`,
      `Persistence check: ${durabilityLabels[confirmation.reason]} \xB7 Candidates: ${confirmation.candidates} / Confirmed: ${confirmation.confirmed}`,
      `\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F: ${durabilityLabels[confirmation.reason]} \xB7 \u041A\u0430\u043D\u0434\u0438\u0434\u0430\u0442\u043E\u0432: ${confirmation.candidates} / \u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u043E: ${confirmation.confirmed}`
    ));
  }
  if (record.runtimeId) evidence.push(`${tr("\u672C\u6B21\u8FD0\u884C ", "Run: ", "\u0417\u0430\u043F\u0443\u0441\u043A: ")}${record.runtimeId.slice(0, 12)}`);
  if (record.baselineRequestId) evidence.push(`${tr("\u6BD4\u8F83\u57FA\u7EBF\u8BF7\u6C42 ", "Baseline request: ", "\u0417\u0430\u043F\u0440\u043E\u0441 \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F: ")}${record.baselineRequestId.slice(0, 12)}`);
  for (const decision of record.transport) {
    const connection = decision.connection;
    if (!connection) continue;
    const description = connection.state === "reused" ? tr("\u590D\u7528\u5DF2\u6709\u8FDE\u63A5", "Reused existing connection", "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u043E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u043E \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435") : `${tr("\u65B0\u5EFA\u8FDE\u63A5\uFF1A", "New connection: ", "\u041D\u043E\u0432\u043E\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435: ")}${connectionCauses[connection.cause]}`;
    const timings = [];
    if (connection.idleMs !== void 0) timings.push(`${tr("\u8DDD\u4E0A\u6B21\u4F7F\u7528 ", "Time since last use: ", "\u0421 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F: ")}${elapsed(connection.idleMs)}`);
    if (connection.ageMs !== void 0) timings.push(`${tr("\u8FDE\u63A5\u5E74\u9F84 ", "Connection age: ", "\u0412\u043E\u0437\u0440\u0430\u0441\u0442 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F: ")}${elapsed(connection.ageMs)}`);
    if (connection.socketGeneration !== void 0) timings.push(`${tr("\u8FDE\u63A5\u4EE3\u6B21 #", "Connection generation #", "\u041F\u043E\u043A\u043E\u043B\u0435\u043D\u0438\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F \u2116")}${connection.socketGeneration}`);
    if (connection.closeCode !== void 0) timings.push(`${tr("\u5173\u95ED\u7801 ", "Close code: ", "\u041A\u043E\u0434 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F: ")}${connection.closeCode}`);
    evidence.push([description, ...timings].join(" \xB7 "));
  }
  if (record.replay) {
    const parts = [tr(
      `\u539F\u751F\u56DE\u653E\u4FDD\u7559\uFF1A${record.replay.nativeBlocks} / ${record.replay.totalBlocks} \u5757\uFF08\u964D\u7EA7 ${record.replay.degradedBlocks} \u5757\uFF09`,
      `Native replay blocks preserved: ${record.replay.nativeBlocks} / ${record.replay.totalBlocks} (degraded: ${record.replay.degradedBlocks})`,
      `\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u0431\u043B\u043E\u043A\u043E\u0432 \u0432 \u0438\u0441\u0445\u043E\u0434\u043D\u043E\u043C \u0444\u043E\u0440\u043C\u0430\u0442\u0435: ${record.replay.nativeBlocks} / ${record.replay.totalBlocks} (\u0443\u043F\u0440\u043E\u0449\u0435\u043D\u043E: ${record.replay.degradedBlocks})`
    )];
    if (record.replay.reasons?.length) parts.push(`${tr("\u539F\u56E0\uFF1A", "Reasons: ", "\u041F\u0440\u0438\u0447\u0438\u043D\u044B: ")}${record.replay.reasons.map((reason) => replayReasonLabels[reason]).join(tr("\u3001", ", ", ", "))}`);
    evidence.push(parts.join(" \xB7 "));
  }
  if (record.timings) {
    const parts = [];
    if (record.timings.firstContentMs !== void 0) parts.push(`${tr("\u9996\u4E2A\u5185\u5BB9\u8017\u65F6 ", "Time to first content: ", "\u0414\u043E \u043F\u0435\u0440\u0432\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445: ")}${elapsed(record.timings.firstContentMs)}`);
    if (record.timings.firstTextMs !== void 0) parts.push(`${tr("\u9996\u4E2A\u6B63\u6587\u8017\u65F6 ", "Time to first text: ", "\u0414\u043E \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0442\u0435\u043A\u0441\u0442\u0430: ")}${elapsed(record.timings.firstTextMs)}`);
    if (parts.length) evidence.push(parts.join(" \xB7 "));
  }
  if (record.metering) {
    const { reportedInputTokens: input, reportedCachedTokens: cached, reportedOutputTokens: output, reportedCacheWriteTokens: write } = record.metering;
    const counts = [];
    if (input !== void 0) counts.push(`${tr("\u603B\u8F93\u5165 ", "Total input: ", "\u0412\u0441\u0435\u0433\u043E \u043D\u0430 \u0432\u0445\u043E\u0434\u0435: ")}${input.toLocaleString()}`);
    if (cached !== void 0) counts.push(`${tr("\u7F13\u5B58\u8BFB\u53D6 ", "Cache reads: ", "\u0427\u0442\u0435\u043D\u0438\u0435 \u0438\u0437 \u043A\u044D\u0448\u0430: ")}${cached.toLocaleString()}`);
    if (write !== void 0) counts.push(`${tr("\u7F13\u5B58\u5199\u5165 ", "Cache writes: ", "\u0417\u0430\u043F\u0438\u0441\u044C \u0432 \u043A\u044D\u0448: ")}${write.toLocaleString()}`);
    if (output !== void 0) counts.push(`${tr("\u8F93\u51FA ", "Output: ", "\u0412\u044B\u0432\u043E\u0434: ")}${output.toLocaleString()}`);
    if (counts.length) evidence.push(`${tr("\u670D\u52A1\u7AEF\u539F\u59CB\u8BA1\u91CF\uFF1A", "Raw server usage: ", "\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u043E\u0431 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438: ")}${counts.join(" / ")}`);
  }
  if (record.request) {
    const request = record.request;
    evidence.push(tr(`\u8BF7\u6C42\u8F93\u5165 ${request.inputItems} \u6761 \xB7 \u5DE5\u5177 ${request.toolCount} \u4E2A`, `Input items: ${request.inputItems} \xB7 Tools: ${request.toolCount}`, `\u042D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u043D\u0430 \u0432\u0445\u043E\u0434\u0435: ${request.inputItems} \xB7 \u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432: ${request.toolCount}`));
    const config = [request.cacheKeyPresent ? tr("\u5DF2\u6307\u5B9A\u7F13\u5B58\u8DEF\u7531\u952E", "Cache routing key specified", "\u041A\u043B\u044E\u0447 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0438\u0437\u0430\u0446\u0438\u0438 \u043A\u044D\u0448\u0430 \u0437\u0430\u0434\u0430\u043D") : tr("\u672A\u6307\u5B9A\u7F13\u5B58\u8DEF\u7531\u952E", "No cache routing key specified", "\u041A\u043B\u044E\u0447 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0438\u0437\u0430\u0446\u0438\u0438 \u043A\u044D\u0448\u0430 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D")];
    if (request.cacheRetention) config.push(`${tr("\u4FDD\u7559\u7B56\u7565 ", "Retention policy: ", "\u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0430 \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F: ")}${request.cacheRetention}`);
    if (request.cacheTtl) config.push(`${tr("\u7F13\u5B58\u671F\u9650 ", "Cache lifetime: ", "\u0421\u0440\u043E\u043A \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0432 \u043A\u044D\u0448\u0435: ")}${request.cacheTtl}`);
    if (request.cacheMode) config.push(`${tr("\u7F13\u5B58\u6A21\u5F0F ", "Cache mode: ", "\u0420\u0435\u0436\u0438\u043C \u043A\u044D\u0448\u0430: ")}${request.cacheMode}`);
    if (request.comparisonIdPresent) config.push(tr("\u5DF2\u643A\u5E26\u6BD4\u8F83\u57FA\u7EBF ID", "Baseline ID included", "\u041F\u0435\u0440\u0435\u0434\u0430\u043D \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0431\u0430\u0437\u044B \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F"));
    evidence.push(config.join(" \xB7 "));
  }
  if (record.disconnect) {
    const parts = [`${tr("WebSocket \u4E2D\u65AD\uFF1A", "WebSocket disconnected: ", "\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 WebSocket \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u043E: ")}${disconnectCauses[record.disconnect.cause]}`];
    if (record.disconnect.closeCode !== void 0) parts.push(`${tr("\u5173\u95ED\u7801 ", "Close code: ", "\u041A\u043E\u0434 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F: ")}${record.disconnect.closeCode}`);
    if (record.disconnect.lastEventType) {
      const seq = record.disconnect.lastEventSequence === void 0 ? "" : ` (#${record.disconnect.lastEventSequence})`;
      parts.push(tr(`\u6700\u540E\u4E8B\u4EF6 ${record.disconnect.lastEventType}${seq}`, `Last event: ${record.disconnect.lastEventType}${seq}`, `\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u0441\u043E\u0431\u044B\u0442\u0438\u0435: ${record.disconnect.lastEventType}${seq}`));
    }
    evidence.push(parts.join(" \xB7 "));
  }
  if (record.server?.model) evidence.push(`${tr("\u670D\u52A1\u7AEF\u6A21\u578B ", "Server model: ", "\u041C\u043E\u0434\u0435\u043B\u044C \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435: ")}${record.server.model}`);
  if (record.server?.reasoningEffort) evidence.push(`${tr("\u670D\u52A1\u7AEF\u63A8\u7406\u5F3A\u5EA6 ", "Server reasoning effort: ", "\u0413\u043B\u0443\u0431\u0438\u043D\u0430 \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u0439 \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435: ")}${record.server.reasoningEffort}`);
  if (record.server?.status) evidence.push(`${tr("\u670D\u52A1\u7AEF\u72B6\u6001\uFF1A", "Server status: ", "\u0421\u0442\u0430\u0442\u0443\u0441 \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435: ")}${serverStatuses[record.server.status]}`);
  if (record.server?.failure) evidence.push(`${tr("\u670D\u52A1\u7AEF\u9519\u8BEF\u7C7B\u522B\uFF1A", "Server error category: ", "\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F \u043E\u0448\u0438\u0431\u043A\u0438 \u0441\u0435\u0440\u0432\u0435\u0440\u0430: ")}${failureLabels[record.server.failure]}`);
  if (record.server?.cacheDiagnostics) {
    const diag = record.server.cacheDiagnostics;
    const parts = [`${tr("\u670D\u52A1\u7AEF\u7F13\u5B58\u8BCA\u65AD\uFF1A", "Server cache diagnostics: ", "\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430 \u043A\u044D\u0448\u0430 \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435: ")}${cacheDiagnosticStatuses[diag.status]}`];
    const reasonList = diag.reasons?.length ? diag.reasons : diag.reason ? [diag.reason] : [];
    if (reasonList.length) parts.push(`${tr("\u539F\u56E0\uFF1A", "Reasons: ", "\u041F\u0440\u0438\u0447\u0438\u043D\u044B: ")}${reasonList.map((r) => cacheDiagnosticReasons[r]).join(tr("\u3001", ", ", ", "))}`);
    if (diag.reusableTokens !== void 0) parts.push(`${tr("\u53EF\u590D\u7528 ", "Reusable tokens: ", "\u0422\u043E\u043A\u0435\u043D\u043E\u0432 \u0434\u043B\u044F \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0433\u043E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F: ")}${diag.reusableTokens.toLocaleString()}`);
    if (diag.lostTokens !== void 0) parts.push(`${tr("\u635F\u5931 ", "Lost tokens: ", "\u041F\u043E\u0442\u0435\u0440\u044F\u043D\u043E \u0442\u043E\u043A\u0435\u043D\u043E\u0432: ")}${diag.lostTokens.toLocaleString()}`);
    evidence.push(parts.join(" \xB7 "));
  }
  if (record.server?.responseIdHash) evidence.push(`${tr("\u54CD\u5E94\u6807\u8BC6\u6307\u7EB9 ", "Response ID fingerprint: ", "\u041E\u0442\u043F\u0435\u0447\u0430\u0442\u043E\u043A \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u0430 \u043E\u0442\u0432\u0435\u0442\u0430: ")}${record.server.responseIdHash.slice(0, 12)}`);
  let summary = meteringSummary(record);
  if (record.disconnect && record.outcome === "failed") summary += tr(
    ` \xB7 WebSocket \u4E2D\u65AD\uFF08${disconnectCauses[record.disconnect.cause]}\uFF09`,
    ` \xB7 WebSocket disconnected (${disconnectCauses[record.disconnect.cause]})`,
    ` \xB7 \u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 WebSocket \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u043E (${disconnectCauses[record.disconnect.cause]})`
  );
  if (record.durability?.reason === "flush-failed") summary += tr(" \xB7 \u4F1A\u8BDD\u5386\u53F2\u4FDD\u5B58\u5931\u8D25", " \xB7 Failed to save session history", " \xB7 \u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u0441\u0435\u0430\u043D\u0441\u0430");
  if (record.durability?.reason === "history-mismatch") summary += tr(" \xB7 \u524D\u5E8F\u5386\u53F2\u4E0D\u5339\u914D", " \xB7 Previous history mismatch", " \xB7 \u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u044F \u043D\u0435 \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u0435\u0442");
  return { summary, evidence };
}
function meteringSummary(record) {
  const metering = record.metering;
  if (!metering && record.runtimeId) return tr("\u8BF7\u6C42\u7ED3\u675F\u524D\u672A\u6536\u5230\u670D\u52A1\u7AEF\u7528\u91CF", "No usage data received before the request ended", "\u0414\u043E \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u0437\u0430\u043F\u0440\u043E\u0441\u0430 \u0441\u0435\u0440\u0432\u0435\u0440 \u043D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u043B \u0434\u0430\u043D\u043D\u044B\u0435 \u043E\u0431 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438");
  if (!metering) return tr("\u65E7\u8BB0\u5F55\uFF1A\u672A\u533A\u5206\u7F13\u5B58\u7F3A\u5931\u4E0E\u96F6", "Legacy record: missing cache data and zero hits are indistinguishable", "\u0421\u0442\u0430\u0440\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C: \u043D\u0435\u043B\u044C\u0437\u044F \u043E\u0442\u043B\u0438\u0447\u0438\u0442\u044C \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E \u043A\u044D\u0448\u0435 \u043E\u0442 \u043D\u0443\u043B\u044F \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439");
  if (metering.usage === "missing") return tr("\u670D\u52A1\u7AEF\u672A\u63D0\u4F9B\u7528\u91CF", "Server did not report usage", "\u0421\u0435\u0440\u0432\u0435\u0440 \u043D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u043B \u0434\u0430\u043D\u043D\u044B\u0435 \u043E\u0431 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438");
  if (metering.usage === "invalid") return tr("\u670D\u52A1\u7AEF\u7528\u91CF\u5B57\u6BB5\u65E0\u6548", "Invalid usage field from server", "\u0421\u0435\u0440\u0432\u0435\u0440 \u043F\u0435\u0440\u0435\u0434\u0430\u043B \u043D\u0435\u0432\u0435\u0440\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F");
  if (metering.cache === "missing") return tr("\u670D\u52A1\u7AEF\u672A\u63D0\u4F9B\u7F13\u5B58\u8BA1\u91CF", "Server did not report cache usage", "\u0421\u0435\u0440\u0432\u0435\u0440 \u043D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u043B \u0434\u0430\u043D\u043D\u044B\u0435 \u043E\u0431 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438 \u043A\u044D\u0448\u0430");
  if (metering.cache === "invalid") return tr("\u670D\u52A1\u7AEF\u7F13\u5B58\u8BA1\u91CF\u5B57\u6BB5\u65E0\u6548", "Invalid cache usage field from server", "\u0421\u0435\u0440\u0432\u0435\u0440 \u043F\u0435\u0440\u0435\u0434\u0430\u043B \u043D\u0435\u0432\u0435\u0440\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F \u043A\u044D\u0448\u0430");
  if (metering.cache === "positive") return tr("\u670D\u52A1\u7AEF\u8FD4\u56DE\u7F13\u5B58\u547D\u4E2D", "Server reported a cache hit", "\u0421\u0435\u0440\u0432\u0435\u0440 \u0441\u043E\u043E\u0431\u0449\u0438\u043B \u043E \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0438 \u0432 \u043A\u044D\u0448");
  const last = record.transport.at(-1);
  const prefix = record.prefix;
  const stable = prefix && ["append", "unchanged"].includes(prefix.change) && !prefix.instructionsChanged && !prefix.toolsChanged && !prefix.settingsChanged;
  if (last?.mode === "ws-incremental" && stable) return tr("\u8FDE\u63A5\u4E0E\u524D\u7F00\u7A33\u5B9A\uFF0C\u670D\u52A1\u7AEF\u660E\u786E\u8FD4\u56DE\u96F6\u547D\u4E2D", "Connection and prefix stable; server reported zero cache hits", "\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u0440\u0435\u0444\u0438\u043A\u0441 \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0438\u0441\u044C, \u0441\u0435\u0440\u0432\u0435\u0440 \u0441\u043E\u043E\u0431\u0449\u0438\u043B \u043E \u043D\u0443\u043B\u0435 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 \u0432 \u043A\u044D\u0448");
  if (last?.connection?.state === "new") return tr("\u670D\u52A1\u7AEF\u660E\u786E\u8FD4\u56DE\u96F6\u547D\u4E2D\uFF0C\u672C\u6B21\u65B0\u5EFA\u8FDE\u63A5", "Server reported zero cache hits on a new connection", "\u041D\u0430 \u043D\u043E\u0432\u043E\u043C \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0438 \u0441\u0435\u0440\u0432\u0435\u0440 \u0441\u043E\u043E\u0431\u0449\u0438\u043B \u043E \u043D\u0443\u043B\u0435 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 \u0432 \u043A\u044D\u0448");
  return tr("\u670D\u52A1\u7AEF\u660E\u786E\u8FD4\u56DE\u96F6\u547D\u4E2D", "Server reported zero cache hits", "\u0421\u0435\u0440\u0432\u0435\u0440 \u0441\u043E\u043E\u0431\u0449\u0438\u043B \u043E \u043D\u0443\u043B\u0435 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 \u0432 \u043A\u044D\u0448");
}
function routingEvidence(record) {
  const evidence = [];
  const routing = record.routing;
  if (routing) {
    if (routing.previousGapMs !== void 0) evidence.push(`${tr("\u8DDD\u524D\u6B21\u8BF7\u6C42 ", "Time since previous request: ", "\u0421 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0433\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430: ")}${elapsed(routing.previousGapMs)}`);
    if (routing.accountChanged) evidence.push(tr("\u804A\u5929\u8D26\u53F7\u5DF2\u53D8\u5316", "Chat account changed", "\u0421\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0447\u0430\u0442\u0430"));
    if (routing.connectionChanged) evidence.push(tr("\u8D26\u53F7\u8FDE\u63A5\u4EE3\u6B21\u5DF2\u53D8\u5316", "Account connection generation changed", "\u0421\u043C\u0435\u043D\u0438\u043B\u043E\u0441\u044C \u043F\u043E\u043A\u043E\u043B\u0435\u043D\u0438\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430"));
    if (routing.modelChanged) evidence.push(tr("\u8BF7\u6C42\u6A21\u578B\u5DF2\u53D8\u5316", "Requested model changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0430\u0441\u044C \u0437\u0430\u043F\u0440\u043E\u0448\u0435\u043D\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C"));
    if (routing.wireSessionChanged) evidence.push(tr("\u53D1\u9001\u7ED9\u670D\u52A1\u7AEF\u7684\u4F1A\u8BDD\u6807\u8BC6\u5DF2\u53D8\u5316", "Session ID sent to the server changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0441\u0435\u0430\u043D\u0441\u0430, \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C\u044B\u0439 \u0441\u0435\u0440\u0432\u0435\u0440\u0443"));
    evidence.push(tr(
      `\u670D\u52A1\u7AEF\u4F1A\u8BDD\u6307\u7EB9 ${routing.wireSessionHash.slice(0, 12)} \xB7 \u8D26\u53F7\u8FDE\u63A5\u6307\u7EB9 ${routing.connectionHash.slice(0, 12)}`,
      `Server session fingerprint: ${routing.wireSessionHash.slice(0, 12)} \xB7 Account connection fingerprint: ${routing.connectionHash.slice(0, 12)}`,
      `\u041E\u0442\u043F\u0435\u0447\u0430\u0442\u043E\u043A \u0441\u0435\u0430\u043D\u0441\u0430 \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435: ${routing.wireSessionHash.slice(0, 12)} \xB7 \u041E\u0442\u043F\u0435\u0447\u0430\u0442\u043E\u043A \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430: ${routing.connectionHash.slice(0, 12)}`
    ));
  }
  if (record.prefix?.instructionsChanged) evidence.push(tr("\u7CFB\u7EDF\u6307\u4EE4\u6307\u7EB9\u5DF2\u53D8\u5316", "System instructions fingerprint changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u043E\u0442\u043F\u0435\u0447\u0430\u0442\u043E\u043A \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u0445 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0439"));
  if (record.prefix?.toolsChanged) evidence.push(tr("\u5DE5\u5177\u5B9A\u4E49\u6307\u7EB9\u5DF2\u53D8\u5316", "Tool definitions fingerprint changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u043E\u0442\u043F\u0435\u0447\u0430\u0442\u043E\u043A \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0439 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432"));
  if (record.prefix?.settingsChanged) evidence.push(tr("\u8BF7\u6C42\u8BBE\u7F6E\u6307\u7EB9\u5DF2\u53D8\u5316", "Request settings fingerprint changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u043E\u0442\u043F\u0435\u0447\u0430\u0442\u043E\u043A \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u043E\u0432 \u0437\u0430\u043F\u0440\u043E\u0441\u0430"));
  if (record.prefix?.change === "changed") evidence.push(tr("\u5DF2\u6709\u8F93\u5165\u524D\u7F00\u5DF2\u53D8\u5316", "Existing input prefix changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u043F\u0440\u0435\u0444\u0438\u043A\u0441 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0433\u043E \u0432\u0432\u043E\u0434\u0430"));
  if (record.prefix?.expectedOutputMatched === false) evidence.push(tr("\u4E0A\u4E00\u8F6E\u5B8C\u6210\u8F93\u51FA\u5728\u672C\u6B21\u56DE\u653E\u65F6\u53D1\u751F\u53D8\u5316", "Previous output changed during replay", "\u041F\u0440\u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0439 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0433\u043E \u0448\u0430\u0433\u0430"));
  if (record.prefix?.systemPromptSource) evidence.push(`${tr("\u7CFB\u7EDF\u63D0\u793A\u6765\u6E90\uFF1A", "System prompt source: ", "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0441\u0438\u0441\u0442\u0435\u043C\u043D\u043E\u0433\u043E \u043F\u0440\u043E\u043C\u043F\u0442\u0430: ")}${systemPromptSourceLabels[record.prefix.systemPromptSource]}`);
  if (record.prefixSkipped) evidence.push(tr("\u8F93\u5165\u8D85\u8FC7\u8BCA\u65AD\u9884\u7B97\uFF0C\u672C\u6B21\u8DF3\u8FC7\u524D\u7F00\u6BD4\u8F83", "Input exceeds the diagnostic budget; prefix comparison skipped", "\u0412\u0432\u043E\u0434 \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u043B\u0438\u043C\u0438\u0442 \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0438, \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435 \u043F\u0440\u0435\u0444\u0438\u043A\u0441\u043E\u0432 \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E"));
  return evidence;
}
function elapsed(milliseconds) {
  if (milliseconds < 6e4) return tr(`${(milliseconds / 1e3).toFixed(1)} \u79D2`, `${(milliseconds / 1e3).toFixed(1)} s`, `${(milliseconds / 1e3).toFixed(1)} \u0441`);
  return tr(`${(milliseconds / 6e4).toFixed(1)} \u5206\u949F`, `${(milliseconds / 6e4).toFixed(1)} min`, `${(milliseconds / 6e4).toFixed(1)} \u043C\u0438\u043D`);
}

// src/client/Diagnostics.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var secondary2 = "var(--dsw-alias-text-secondary)";
var border2 = "1px solid var(--dsw-alias-border-default, color-mix(in srgb, currentColor 14%, transparent))";
var hint3 = { margin: 0, color: secondary2, fontSize: 12, lineHeight: 1.6 };
var row3 = { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 };
var cell = { padding: "9px 10px", textAlign: "left", borderBottom: border2, verticalAlign: "top", whiteSpace: "nowrap" };
var selectStyle = { fontSize: 12, padding: "4px 8px", borderRadius: 4, border: border2, background: "transparent", color: "inherit" };
var categories = {
  get conversation() {
    return tr("\u4E3B\u4F1A\u8BDD", "Main session", "\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u0441\u0435\u0430\u043D\u0441");
  },
  get subagent() {
    return tr("\u5B50\u667A\u80FD\u4F53", "Subagent", "\u0421\u0443\u0431\u0430\u0433\u0435\u043D\u0442");
  },
  get compaction() {
    return tr("\u4E0A\u4E0B\u6587\u538B\u7F29", "Context compaction", "\u0421\u0436\u0430\u0442\u0438\u0435 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430");
  },
  get "session-title"() {
    return tr("\u4F1A\u8BDD\u6807\u9898", "Session title", "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u0441\u0435\u0430\u043D\u0441\u0430");
  },
  get independent() {
    return tr("\u72EC\u7ACB\u8C03\u7528", "Standalone call", "\u041E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u044B\u0437\u043E\u0432");
  },
  get "connection-test"() {
    return tr("\u8FDE\u63A5\u9A8C\u8BC1", "Connection test", "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  }
};
var modes = {
  get "ws-full"() {
    return tr("WebSocket \u5168\u91CF", "WebSocket (full)", "WebSocket (\u043F\u043E\u043B\u043D\u044B\u0439 \u0437\u0430\u043F\u0440\u043E\u0441)");
  },
  get "ws-incremental"() {
    return tr("WebSocket \u589E\u91CF", "WebSocket (incremental)", "WebSocket (\u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F)");
  },
  get "http-fallback"() {
    return tr("HTTP \u56DE\u9000", "HTTP fallback", "\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043D\u0430 HTTP");
  },
  http: "HTTP",
  get "not-started"() {
    return tr("\u5C1A\u672A\u53D1\u9001", "Not sent yet", "\u0415\u0449\u0451 \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E");
  }
};
var reasons = {
  get "cold-connection"() {
    return tr("\u65B0\u8FDE\u63A5", "New connection", "\u041D\u043E\u0432\u043E\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435");
  },
  get "no-baseline"() {
    return tr("\u6CA1\u6709\u7EED\u63A5\u57FA\u7EBF", "No baseline for continuation", "\u041D\u0435\u0442 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D\u0438\u044F");
  },
  get "unconfirmed-response"() {
    return tr("\u524D\u5E8F\u54CD\u5E94\u672A\u786E\u8BA4\u6301\u4E45\u5316", "Previous response not confirmed saved", "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0433\u043E \u043E\u0442\u0432\u0435\u0442\u0430 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u043E");
  },
  get "settings-changed"() {
    return tr("\u8BF7\u6C42\u8BBE\u7F6E\u53D8\u5316", "Request settings changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0438\u0441\u044C \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0437\u0430\u043F\u0440\u043E\u0441\u0430");
  },
  get "prefix-changed"() {
    return tr("\u5386\u53F2\u524D\u7F00\u53D8\u5316", "History prefix changed", "\u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u043F\u0440\u0435\u0444\u0438\u043A\u0441 \u0438\u0441\u0442\u043E\u0440\u0438\u0438");
  },
  get continued() {
    return tr("\u589E\u91CF\u7EED\u63A5", "Incremental continuation", "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D\u0438\u0435 \u0441 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0435\u0439 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439");
  },
  get "previous-response-missing"() {
    return tr("\u670D\u52A1\u7AEF\u524D\u5E8F\u54CD\u5E94\u5931\u6548", "Previous response expired on the server", "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043E\u0442\u0432\u0435\u0442 \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D");
  },
  get "socket-fallback"() {
    return tr("\u8FDE\u63A5\u5931\u8D25\u540E\u56DE\u9000", "Fallback after connection failure", "\u0420\u0435\u0437\u0435\u0440\u0432\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C \u043F\u043E\u0441\u043B\u0435 \u043E\u0448\u0438\u0431\u043A\u0438 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  },
  get "independent-call"() {
    return tr("\u65E0\u4F1A\u8BDD\u5F52\u5C5E", "No associated session", "\u0412\u043D\u0435 \u0441\u0435\u0430\u043D\u0441\u0430");
  },
  get "websocket-disabled"() {
    return tr("WebSocket \u5DF2\u5173\u95ED", "WebSocket disabled", "WebSocket \u043E\u0442\u043A\u043B\u044E\u0447\u0451\u043D");
  },
  get "not-started"() {
    return tr("\u5C1A\u672A\u53D1\u9001", "Not sent yet", "\u0415\u0449\u0451 \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E");
  },
  get "ws-cooldown"() {
    return tr("WebSocket \u51B7\u5374\u671F", "WebSocket cooldown", "\u041F\u0430\u0443\u0437\u0430 \u043F\u0435\u0440\u0435\u0434 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u043C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u043C WebSocket");
  },
  get "planned-rotation"() {
    return tr("\u8FDE\u63A5\u5BFF\u547D\u4E3B\u52A8\u8F6E\u6362", "Scheduled connection renewal", "\u041F\u043B\u0430\u043D\u043E\u0432\u043E\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  },
  get "connection-limit"() {
    return tr("\u8FBE\u5230\u8FDE\u63A5\u65F6\u957F\u4E0A\u9650", "Connection lifetime limit reached", "\u0414\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442 \u043F\u0440\u0435\u0434\u0435\u043B \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  },
  get "health-check-failed"() {
    return tr("\u8FDE\u63A5\u63A2\u6D3B\u5931\u8D25", "Connection health check failed", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u044C \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F");
  }
};
var outcomes = {
  get completed() {
    return tr("\u5B8C\u6210", "Completed", "\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E");
  },
  get failed() {
    return tr("\u5931\u8D25", "Failed", "\u041E\u0448\u0438\u0431\u043A\u0430");
  },
  get cancelled() {
    return tr("\u53D6\u6D88", "Cancelled", "\u041E\u0442\u043C\u0435\u043D\u0435\u043D\u043E");
  }
};
function Diagnostics({ diagnostics, controller, busy }) {
  const [categoryFilter, setCategoryFilter] = (0, import_react4.useState)("all");
  const [modelFilter, setModelFilter] = (0, import_react4.useState)("all");
  const [reasonFilter, setReasonFilter] = (0, import_react4.useState)("all");
  const [exportStatus, setExportStatus] = (0, import_react4.useState)();
  const [open, setOpen] = (0, import_react4.useState)(false);
  const [query, setQuery] = (0, import_react4.useState)();
  const [queryFailed, setQueryFailed] = (0, import_react4.useState)(false);
  const queryError = queryFailed ? tr("\u8BCA\u65AD\u67E5\u8BE2\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5\u3002", "Could not load diagnostics. Refresh and try again.", "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0443. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.") : void 0;
  const hasFilter = categoryFilter !== "all" || modelFilter !== "all" || reasonFilter !== "all";
  const filterKey = JSON.stringify([categoryFilter, modelFilter, reasonFilter]);
  const currentQuery = query?.source === diagnostics && query?.key === filterKey ? query : void 0;
  const selected = currentQuery?.snapshot ?? (hasFilter ? void 0 : diagnostics);
  const recent = selected?.recent ?? [];
  const records = selected?.records ?? recent;
  const models = diagnostics?.models ?? [...new Set((diagnostics?.recent ?? []).map((record) => record.model))];
  const metrics = selected?.metrics ?? unifiedMetrics(records);
  const loading = open && !currentQuery && !queryError;
  (0, import_react4.useEffect)(() => {
    if (!open || !diagnostics) return;
    let active = true;
    setQueryFailed(false);
    setExportStatus(void 0);
    const filter = { category: categoryFilter, model: modelFilter, reason: reasonFilter };
    void controller.queryDiagnostics(filter).then((snapshot) => {
      if (active) setQuery({ source: diagnostics, key: filterKey, snapshot });
    }).catch(() => {
      if (active) setQueryFailed(true);
    });
    return () => {
      active = false;
    };
  }, [open, diagnostics, controller, categoryFilter, modelFilter, reasonFilter, filterKey]);
  const handleExport = async (kind) => {
    if (!currentQuery) return;
    try {
      const content = kind === "json" ? exportDiagnosticsJson(currentQuery.snapshot) : exportDiagnosticsCsv(currentQuery.snapshot);
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(content);
        setExportStatus({ format: kind.toUpperCase() });
      } else {
        setExportStatus({ format: kind.toUpperCase(), size: content.length });
      }
    } catch {
      setExportStatus("failed");
    }
  };
  const retained = `${diagnostics?.retained ?? 0} / ${diagnostics?.limit ?? 2e3}`;
  const storageError = selected?.storageError ?? diagnostics?.storageError;
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { style: { borderTop: border2, padding: "20px 0" }, onToggle: (event) => setOpen(event.currentTarget.open), children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("summary", { style: { cursor: "pointer", fontSize: 13 }, children: tr("\u7F13\u5B58\u8BCA\u65AD", "Cache diagnostics", "\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430 \u043A\u044D\u0448\u0430") }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { display: "grid", gap: 16, marginTop: 16 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: row3, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { style: hint3, children: [
          tr(`\u5DF2\u4FDD\u7559 ${retained} \u6761\u8BF7\u6C42`, `Requests retained: ${retained}`, `\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432: ${retained}`),
          hasFilter && selected ? tr(` \xB7 \u5339\u914D ${selected.retained} \u6761`, ` \xB7 Matching: ${selected.retained}`, ` \xB7 \u041F\u043E \u0444\u0438\u043B\u044C\u0442\u0440\u0443: ${selected.retained}`) : "",
          selected?.since ? `${tr(" \xB7 \u81EA ", " \xB7 Since ", " \xB7 \u0421 ")}${dateTime2(selected.since)}` : ""
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" }, children: [
          diagnostics && diagnostics.retained > 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_dsh_client_ui_primitives4.Button, { size: "sm", variant: "ghost", disabled: busy || !currentQuery, onClick: () => {
              void handleExport("json");
            }, children: tr("\u590D\u5236 JSON", "Copy JSON", "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C JSON") }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_dsh_client_ui_primitives4.Button, { size: "sm", variant: "ghost", disabled: busy || !currentQuery, onClick: () => {
              void handleExport("csv");
            }, children: tr("\u590D\u5236 CSV", "Copy CSV", "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C CSV") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_dsh_client_ui_primitives4.Button, { size: "sm", variant: "ghost", disabled: busy, onClick: () => {
            void controller.run("status");
          }, children: tr("\u5237\u65B0\u8BCA\u65AD", "Refresh diagnostics", "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0443") })
        ] })
      ] }),
      exportStatus && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { role: "status", style: hint3, children: exportStatus === "failed" ? tr("\u5BFC\u51FA\u5931\u8D25", "Export failed", "\u041E\u0448\u0438\u0431\u043A\u0430 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430") : exportStatus.size === void 0 ? tr(`\u5DF2\u590D\u5236 ${exportStatus.format} \u5230\u526A\u8D34\u677F`, `Copied ${exportStatus.format} to clipboard`, `${exportStatus.format} \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D \u0432 \u0431\u0443\u0444\u0435\u0440 \u043E\u0431\u043C\u0435\u043D\u0430`) : tr(`\u5DF2\u751F\u6210 ${exportStatus.format}\uFF08${exportStatus.size} \u5B57\u8282\uFF09`, `Generated ${exportStatus.format} (${exportStatus.size} bytes)`, `\u0421\u043E\u0437\u0434\u0430\u043D ${exportStatus.format} (${exportStatus.size} \u0411)`) }),
      loading && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { role: "status", style: hint3, children: tr("\u6B63\u5728\u8BFB\u53D6\u5168\u90E8\u5339\u914D\u8BB0\u5F55\u2026", "Loading all matching records\u2026", "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0432\u0441\u0435\u0445 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0445 \u0437\u0430\u043F\u0438\u0441\u0435\u0439\u2026") }),
      queryError && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { role: "status", style: hint3, children: localizeError(queryError) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { style: hint3, children: tr("\u53EA\u8BB0\u5F55\u7EDF\u8BA1\u4E0E\u54C8\u5E0C\uFF1B\u5DF2\u6709\u4EFB\u52A1\u4E0D\u8FFD\u6EAF\u3002\u72EC\u7ACB\u8C03\u7528\u7684\u5177\u4F53\u6765\u6E90\u672A\u8BC6\u522B\u3002", "Only statistics and hashes are recorded. Earlier tasks are not included. The source of standalone calls is unknown.", "\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0438 \u0445\u044D\u0448\u0438. \u0414\u0430\u043D\u043D\u044B\u0435 \u043F\u043E \u043F\u0440\u0435\u0436\u043D\u0438\u043C \u0437\u0430\u0434\u0430\u0447\u0430\u043C \u043D\u0435 \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442\u0441\u044F \u0437\u0430\u0434\u043D\u0438\u043C \u0447\u0438\u0441\u043B\u043E\u043C. \u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0445 \u0432\u044B\u0437\u043E\u0432\u043E\u0432 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u0435\u043D.") }),
      storageError && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { role: "status", style: hint3, children: localizeError(storageError) }),
      !diagnostics?.retained ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { style: hint3, children: tr("\u53D1\u8D77\u65B0\u4EFB\u52A1\u540E\uFF0C\u53EF\u5728\u8FD9\u91CC\u67E5\u770B\u7F13\u5B58\u7528\u91CF\u548C\u7EED\u63A5\u51B3\u7B56\u3002", "Start a new task to see cache usage and continuation decisions here.", "\u041D\u0430\u0447\u043D\u0438\u0442\u0435 \u043D\u043E\u0432\u0443\u044E \u0437\u0430\u0434\u0430\u0447\u0443, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443 \u043A\u044D\u0448\u0430 \u0438 \u0440\u0435\u0448\u0435\u043D\u0438\u044F \u043E \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D\u0438\u0438 \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432.") }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Table, { label: tr("\u6309\u8BF7\u6C42\u7C7B\u578B\u6C47\u603B\u7F13\u5B58\u8BCA\u65AD", "Cache diagnostics by request type", "\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430 \u043A\u044D\u0448\u0430 \u043F\u043E \u0442\u0438\u043F\u0443 \u0437\u0430\u043F\u0440\u043E\u0441\u0430"), headings: [
          tr("\u8BF7\u6C42\u7C7B\u578B", "Request type", "\u0422\u0438\u043F \u0437\u0430\u043F\u0440\u043E\u0441\u0430"),
          tr("\u5DF2\u8BA1\u91CF / \u8BF7\u6C42\u6570", "Measured / Total", "\u0421 \u0434\u0430\u043D\u043D\u044B\u043C\u0438 / \u0412\u0441\u0435\u0433\u043E"),
          tr("\u5931\u8D25\u6216\u53D6\u6D88", "Failed or cancelled", "\u041E\u0448\u0438\u0431\u043A\u0438 \u0438\u043B\u0438 \u043E\u0442\u043C\u0435\u043D\u044B"),
          tr("\u672A\u7F13\u5B58\u8F93\u5165", "Uncached input", "\u0412\u0432\u043E\u0434 \u0432\u043D\u0435 \u043A\u044D\u0448\u0430"),
          tr("\u7F13\u5B58\u547D\u4E2D", "Cache hits", "\u041F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u044F \u0432 \u043A\u044D\u0448"),
          tr("\u7F13\u5B58\u5199\u5165", "Cache writes", "\u0417\u0430\u043F\u0438\u0441\u044C \u0432 \u043A\u044D\u0448"),
          tr("\u8F93\u51FA", "Output", "\u0412\u044B\u0432\u043E\u0434"),
          tr("\u7D2F\u8BA1\u8BF7\u6C42\u8017\u65F6", "Total request time", "\u0421\u0443\u043C\u043C\u0430\u0440\u043D\u043E\u0435 \u0432\u0440\u0435\u043C\u044F \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432")
        ], children: (selected?.groups ?? []).map((group) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { scope: "row", style: { ...cell, fontWeight: 400 }, children: categories[group.category] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("td", { style: cell, children: [
            group.measuredRequests,
            " / ",
            group.requests
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { style: cell, children: group.failed }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { style: cell, children: format(group.inputTokens - group.cachedTokens) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { style: cell, children: hitRate(group.inputTokens, group.cachedTokens) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { style: cell, children: group.cacheWriteTokens === void 0 ? "\u2014" : format(group.cacheWriteTokens) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { style: cell, children: format(group.outputTokens) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { style: cell, children: duration(group.durationMs) })
        ] }, group.category)) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { style: hint3, children: tr("\u547D\u4E2D\u7387\u6309\u5DF2\u8BA1\u91CF\u7684\u8F93\u5165 token \u8BA1\u7B97\uFF1B\u8017\u65F6\u4E3A\u5404\u8BF7\u6C42\u7D2F\u8BA1\u503C\uFF0C\u5E76\u884C\u8BF7\u6C42\u7684\u8017\u65F6\u4F1A\u91CD\u53E0\u3002", "The hit rate is based on measured input tokens. Durations are summed, so parallel requests count overlapping time separately.", "\u0414\u043E\u043B\u044F \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u043F\u043E \u0443\u0447\u0442\u0451\u043D\u043D\u044B\u043C \u0432\u0445\u043E\u0434\u043D\u044B\u043C \u0442\u043E\u043A\u0435\u043D\u0430\u043C. \u0412\u0440\u0435\u043C\u044F \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u0441\u0443\u043C\u043C\u0438\u0440\u0443\u0435\u0442\u0441\u044F, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0443 \u043F\u0430\u0440\u0430\u043B\u043B\u0435\u043B\u044C\u043D\u044B\u0445 \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u044E\u0449\u0438\u0435\u0441\u044F \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B\u044B \u0443\u0447\u0438\u0442\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0440\u0430\u0437.") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Decisions, { reasonsList: selected?.reasons ?? [], metrics }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          FilterBar,
          {
            categoryFilter,
            onCategory: setCategoryFilter,
            modelFilter,
            onModel: setModelFilter,
            models,
            reasonFilter,
            onReason: setReasonFilter,
            reasonsList: diagnostics.reasons.map((r) => r.reason)
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Recent, { records: recent, allRecords: records })
      ] })
    ] })
  ] });
}
function FilterBar(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { ...row3, justifyContent: "flex-start", gap: 10, fontSize: 12 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { children: [
      tr("\u7C7B\u578B", "Type", "\u0422\u0438\u043F"),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("select", { style: selectStyle, value: props.categoryFilter, onChange: (e) => props.onCategory(e.target.value), children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "all", children: tr("\u5168\u90E8", "All", "\u0412\u0441\u0435") }),
        Object.entries(categories).map(([key2, label]) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: key2, children: label }, key2))
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { children: [
      tr("\u6A21\u578B", "Model", "\u041C\u043E\u0434\u0435\u043B\u044C"),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("select", { style: selectStyle, value: props.modelFilter, onChange: (e) => props.onModel(e.target.value), children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "all", children: tr("\u5168\u90E8", "All", "\u0412\u0441\u0435") }),
        props.models.map((m) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: m, children: m }, m))
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { children: [
      tr("\u8FDE\u63A5\u4E8B\u4EF6", "Connection event", "\u0421\u043E\u0431\u044B\u0442\u0438\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F"),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("select", { style: selectStyle, value: props.reasonFilter, onChange: (e) => props.onReason(e.target.value), children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "all", children: tr("\u5168\u90E8", "All", "\u0412\u0441\u0435") }),
        props.reasonsList.map((r) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: r, children: reasons[r] ?? r }, r))
      ] })
    ] })
  ] });
}
function Decisions({ reasonsList, metrics }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { display: "grid", gap: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("strong", { style: { fontSize: 12, fontWeight: 500 }, children: tr("\u7EED\u63A5\u51B3\u7B56\u4E0E\u6837\u672C\u7EDF\u8BA1", "Continuation decisions and sample statistics", "\u0420\u0435\u0448\u0435\u043D\u0438\u044F \u043E \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D\u0438\u0438 \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u0438 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0432\u044B\u0431\u043E\u0440\u043A\u0438") }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { ...row3, justifyContent: "flex-start", gap: "6px 18px", fontSize: 12 }, children: [
      reasonsList.map((item) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
        reasons[item.reason] ?? item.reason,
        tr("\uFF1A", ": ", ": "),
        item.requests
      ] }, item.reason)),
      !reasonsList.length && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { style: hint3, children: tr("\u6682\u672A\u8BB0\u5F55\u4F20\u8F93\u51B3\u7B56\u3002", "No transport decisions recorded yet.", "\u0420\u0435\u0448\u0435\u043D\u0438\u044F \u043E \u0441\u043F\u043E\u0441\u043E\u0431\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u044B.") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { style: hint3, children: [
      tr("\u7F13\u5B58\u8BFB\u53D6\u7387\uFF1A", "Cache read rate: ", "\u0414\u043E\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F \u0438\u0437 \u043A\u044D\u0448\u0430: "),
      metrics.cacheReadRate === void 0 ? tr("\u672A\u77E5", "Unknown", "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E") : `${(metrics.cacheReadRate * 100).toFixed(1)}%`,
      " \xB7 ",
      tr("\u8BA1\u91CF\u8986\u76D6\u7387\uFF1A", "Metering coverage: ", "\u0414\u043E\u043B\u044F \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u0441 \u0434\u0430\u043D\u043D\u044B\u043C\u0438: "),
      metrics.meteringCoverageRate === void 0 ? tr("\u672A\u77E5", "Unknown", "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E") : `${(metrics.meteringCoverageRate * 100).toFixed(1)}%`,
      " \xB7 ",
      tr("\u5176\u4ED6\u8F93\u5165\u91CF\uFF1A", "Other input tokens: ", "\u041F\u0440\u043E\u0447\u0438\u0435 \u0432\u0445\u043E\u0434\u043D\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B: "),
      metrics.otherInputTokens === void 0 ? tr("\u672A\u77E5", "Unknown", "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E") : format(metrics.otherInputTokens),
      metrics.missingCacheSamples > 0 ? tr(` \xB7 \u7F13\u5B58\u8BA1\u91CF\u7F3A\u5931\u6837\u672C ${metrics.missingCacheSamples} \u6761`, ` \xB7 Samples without cache data: ${metrics.missingCacheSamples}`, ` \xB7 \u0417\u0430\u043F\u0438\u0441\u0435\u0439 \u0431\u0435\u0437 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E \u043A\u044D\u0448\u0435: ${metrics.missingCacheSamples}`) : ""
    ] })
  ] });
}
function Recent({ records, allRecords }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { display: "grid", gap: 8 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("strong", { style: { fontSize: 12, fontWeight: 500 }, children: tr(`\u6700\u8FD1 ${records.length} \u6761\u8BF7\u6C42`, `Recent requests: ${records.length}`, `\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0437\u0430\u043F\u0440\u043E\u0441\u044B: ${records.length}`) }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Table, { label: tr("\u6700\u8FD1\u8BF7\u6C42\u7684\u7F13\u5B58\u548C\u4F20\u8F93\u8BE6\u60C5", "Cache and transport details for recent requests", "\u041A\u044D\u0448 \u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u0434\u0430\u043D\u043D\u044B\u0445 \u0432 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0445 \u0437\u0430\u043F\u0440\u043E\u0441\u0430\u0445"), headings: [
      tr("\u65F6\u95F4 / \u6A21\u578B", "Time / Model", "\u0412\u0440\u0435\u043C\u044F / \u041C\u043E\u0434\u0435\u043B\u044C"),
      tr("\u7C7B\u578B / \u72B6\u6001", "Type / Status", "\u0422\u0438\u043F / \u0421\u0442\u0430\u0442\u0443\u0441"),
      tr("\u672A\u7F13\u5B58 / \u7F13\u5B58 / \u8F93\u51FA", "Uncached / Cached / Output", "\u0412\u043D\u0435 \u043A\u044D\u0448\u0430 / \u0412 \u043A\u044D\u0448\u0435 / \u0412\u044B\u0432\u043E\u0434"),
      tr("\u547D\u4E2D\u7387", "Hit rate", "\u0414\u043E\u043B\u044F \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439"),
      tr("\u8017\u65F6", "Duration", "\u0412\u0440\u0435\u043C\u044F"),
      tr("\u4F20\u8F93\u4E0E\u524D\u7F00", "Transport and prefix", "\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u0438 \u043F\u0440\u0435\u0444\u0438\u043A\u0441")
    ], children: records.map((record) => {
      const previous = findReconnectBaseline(record, allRecords);
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("td", { style: cell, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { children: dateTime2(record.startedAt) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { style: { color: secondary2, maxWidth: 220, overflowWrap: "anywhere", whiteSpace: "normal" }, children: record.model })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("td", { style: cell, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { children: categories[record.category] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { style: { color: secondary2 }, children: outcomes[record.outcome] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { style: cell, children: usageText(record) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { style: cell, children: hitRate(record.inputTokens, record.cachedTokens) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { style: cell, children: duration(record.durationMs) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { style: { ...cell, minWidth: 220, maxWidth: 360, whiteSpace: "normal" }, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(RequestDetails, { record, previous }) })
      ] }, record.id);
    }) })
  ] });
}
function usageText(record) {
  if (record.inputTokens === void 0) return tr("\u672A\u8FD4\u56DE\u7528\u91CF", "Usage not reported", "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E\u0431 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438");
  const output = record.outputTokens === void 0 ? "\u2014" : format(record.outputTokens);
  if (record.cachedTokens === void 0) return `${format(record.inputTokens)} ${tr("\u603B\u8F93\u5165 / \u7F13\u5B58\u672A\u63D0\u4F9B", "total input / cache not reported", "\u0432\u0441\u0435\u0433\u043E \u043D\u0430 \u0432\u0445\u043E\u0434\u0435 / \u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E \u043A\u044D\u0448\u0435")} / ${output}`;
  const write = recordCacheWriteTokens(record);
  const other = recordOtherInputTokens(record);
  const uncached = other !== void 0 ? `${format(other)} ${tr("\u5176\u4ED6", "other", "\u043F\u0440\u043E\u0447\u0438\u0445")} + ${format(write)} ${tr("\u5199\u5165", "writes", "\u0437\u0430\u043F\u0438\u0441\u0430\u043D\u043E")}` : format(record.inputTokens - record.cachedTokens);
  return `${uncached} / ${format(record.cachedTokens)} / ${output}`;
}
function RequestDetails({ record, previous }) {
  const prefix = record.prefix;
  const explanation = diagnosticExplanation(record);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("summary", { style: { cursor: "pointer" }, children: explanation.summary }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { display: "grid", gap: 5, marginTop: 8 }, children: [
      explanation.evidence.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: line }, index)),
      record.transport.map((decision, index) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
        modes[decision.mode],
        tr("\uFF1A", ": ", ": "),
        reasons[decision.reason] ?? decision.reason,
        decision.firstDifference === void 0 ? "" : `${tr("\uFF0C\u9996\u4E2A\u4E0D\u540C\u6761\u76EE ", ", first differing item: ", ", \u043F\u0435\u0440\u0432\u043E\u0435 \u043E\u0442\u043B\u0438\u0447\u0438\u0435 \u0432 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0435 \u2116")}${decision.firstDifference + 1}`
      ] }, index)),
      previous && (record.routing?.connectionChanged || record.transport.some((t) => t.connection?.state === "new")) && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { style: { color: secondary2 }, children: [
        tr(`\u540C\u4F1A\u8BDD\u524D\u5E8F\u5BF9\u7167\uFF08${previous.id.slice(0, 8)}\uFF09\uFF1A \u524D\u6B21\u547D\u4E2D `, `Same session (${previous.id.slice(0, 8)}): previous hit rate `, `\u0412 \u044D\u0442\u043E\u043C \u0441\u0435\u0430\u043D\u0441\u0435 (${previous.id.slice(0, 8)}): \u043F\u0440\u0435\u0436\u043D\u044F\u044F \u0434\u043E\u043B\u044F \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 `),
        hitRate(previous.inputTokens, previous.cachedTokens),
        " \u2192 ",
        tr("\u672C\u6B21 ", "current ", "\u0441\u0435\u0439\u0447\u0430\u0441 "),
        hitRate(record.inputTokens, record.cachedTokens),
        record.timings?.firstContentMs !== void 0 ? `${tr(" \xB7 \u9996\u5185\u5BB9 ", " \xB7 First content: ", " \xB7 \u0414\u043E \u043F\u0435\u0440\u0432\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445: ")}${duration(record.timings.firstContentMs)}` : ""
      ] }),
      prefix && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
          tr(`\u8F93\u5165 ${prefix.itemCount} \u6761`, `Input items: ${prefix.itemCount}`, `\u042D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u043D\u0430 \u0432\u0445\u043E\u0434\u0435: ${prefix.itemCount}`),
          prefix.previousItemCount === void 0 ? "" : tr(`\uFF0C\u524D\u6B21 ${prefix.previousItemCount} \u6761`, `, previous: ${prefix.previousItemCount}`, `, \u0440\u0430\u043D\u0435\u0435: ${prefix.previousItemCount}`),
          prefix.sharedItems === void 0 ? "" : tr(`\uFF0C\u76F8\u540C\u524D\u7F00 ${prefix.sharedItems} \u6761`, `, shared prefix: ${prefix.sharedItems}`, `, \u043E\u0431\u0449\u0438\u0439 \u043F\u0440\u0435\u0444\u0438\u043A\u0441: ${prefix.sharedItems}`)
        ] }),
        prefix.firstDifference !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
          tr("\u9996\u4E2A\u4E0D\u540C\u6761\u76EE\uFF1A", "First differing item: ", "\u041F\u0435\u0440\u0432\u043E\u0435 \u043E\u0442\u043B\u0438\u0447\u0438\u0435 \u0432 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0435 \u2116"),
          prefix.firstDifference + 1
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Hash, { label: tr("\u6307\u4EE4", "Instructions", "\u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0439"), value: prefix.instructionsHash }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Hash, { label: tr("\u5DE5\u5177", "Tools", "\u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432"), value: prefix.toolsHash }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Hash, { label: tr("\u8BBE\u7F6E", "Settings", "\u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A"), value: prefix.settingsHash }),
        prefix.policyHash && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Hash, { label: tr("\u7B56\u7565", "Policy", "\u043F\u043E\u043B\u0438\u0442\u0438\u043A\u0438"), value: prefix.policyHash }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Hash, { label: tr("\u8F93\u5165", "Input", "\u0432\u0432\u043E\u0434\u0430"), value: prefix.inputHash })
      ] })
    ] })
  ] });
}
function Hash({ label, value }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { style: { color: secondary2 }, children: [
    tr(`${label}\u54C8\u5E0C\uFF1A`, `${label} hash: `, `\u0425\u044D\u0448 ${label}: `),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: value.slice(0, 12) })
  ] });
}
function Table({ label, headings, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { role: "region", "aria-label": label, tabIndex: 0, style: { overflowX: "auto", maxWidth: "100%" }, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 12, fontVariantNumeric: "tabular-nums" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tr", { children: headings.map((heading) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { scope: "col", style: { ...cell, color: secondary2, fontWeight: 500 }, children: heading }, heading)) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tbody", { children })
  ] }) });
}
function hitRate(input, cached) {
  return input === void 0 || cached === void 0 || input === 0 ? "\u2014" : `${(cached / input * 100).toFixed(1)}%`;
}
function format(value) {
  return value.toLocaleString();
}
function duration(milliseconds) {
  if (milliseconds < 6e4) return `${(milliseconds / 1e3).toFixed(1)} ${tr("\u79D2", "s", "\u0441")}`;
  const seconds = Math.round(milliseconds / 1e3);
  return `${Math.floor(seconds / 60)} ${tr("\u5206", "min", "\u043C\u0438\u043D")} ${seconds % 60} ${tr("\u79D2", "s", "\u0441")}`;
}
function dateTime2(timestamp) {
  return new Date(timestamp).toLocaleString(void 0, { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

// src/client/Settings.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var usageUrl = "https://chatgpt.com/settings/usage";
var secondary3 = "var(--dsw-alias-text-secondary)";
var border3 = "1px solid var(--dsw-alias-border-default, color-mix(in srgb, currentColor 14%, transparent))";
var row4 = { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" };
var spread = { ...row4, justifyContent: "space-between", columnGap: 20 };
var hint4 = { margin: 0, color: secondary3, fontSize: 12, lineHeight: 1.6 };
function Settings({ controller }) {
  const { status, pending, error, statusPending, quotaPending, modelsPending, quotaError, modelsError } = (0, import_react5.useSyncExternalStore)(controller.subscribe, controller.getSnapshot);
  (0, import_react5.useEffect)(() => {
    let loaded = false;
    const loadModels = () => {
      const current = controller.getSnapshot();
      if (loaded || !current.status || current.pending || current.modelsPending) return;
      loaded = true;
      if (current.status.authenticated && current.status.planEnabled && !current.status.models.length) void controller.run("refreshModels");
    };
    const unsubscribe = controller.subscribe(loadModels);
    void controller.run("status").then(loadModels);
    return unsubscribe;
  }, [controller]);
  const busy = Boolean(pending);
  if (!status) return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { role: "status", style: { fontSize: 14 }, children: [
    error ? localizeError(error) : tr("\u6B63\u5728\u8BFB\u53D6\u8FDE\u63A5\u72B6\u6001\u2026", "Checking connection status\u2026", "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F\u2026"),
    error && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.Button, { size: "sm", onClick: () => {
      void controller.run("status");
    }, children: tr("\u91CD\u8BD5", "Retry", "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C") })
  ] });
  const connectionError = error ?? status.error;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { color: "var(--dsw-alias-text-primary)", fontSize: 14, lineHeight: 1.5, maxWidth: 720, width: "100%", minWidth: 0 }, "aria-label": tr("ChatGPT \u8FDE\u63A5\u8BBE\u7F6E", "ChatGPT connection settings", "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F \u043A ChatGPT"), "aria-busy": busy, children: [
    connectionError && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { role: "alert", style: { margin: "0 0 20px", overflowWrap: "anywhere" }, children: localizeError(connectionError) }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Accounts, { status, controller, busy, refreshing: statusPending }),
    status.authenticated && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Models, { status, controller, busy, loading: modelsPending, error: modelsError }, status.activeAccountId),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Quota, { status, controller, pending, refreshing: quotaPending, error: quotaError }),
    status.authenticated && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Section, { title: tr("\u7528\u91CF", "Usage", "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435"), action: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { href: usageUrl, target: "_blank", rel: "noopener noreferrer", style: { fontSize: 12 }, children: tr("\u5728 ChatGPT \u4E2D\u67E5\u770B", "View in ChatGPT", "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432 ChatGPT") }), children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("dl", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(125px, 1fr))", gap: "20px 16px", margin: "0 0 14px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Usage, { label: tr("\u5B8C\u6210\u8BF7\u6C42", "Completed requests", "\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432"), value: status.usage.requests }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Usage, { label: tr("\u8F93\u5165 token", "Input tokens", "\u0412\u0445\u043E\u0434\u043D\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B"), value: status.usage.inputTokens }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Usage, { label: tr("\u8F93\u51FA token", "Output tokens", "\u0412\u044B\u0445\u043E\u0434\u043D\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B"), value: status.usage.outputTokens }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Usage, { label: tr("\u7F13\u5B58 token", "Cached tokens", "\u0422\u043E\u043A\u0435\u043D\u044B \u0438\u0437 \u043A\u0435\u0448\u0430"), value: status.usage.cachedTokens }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Usage, { label: tr("\u7F13\u5B58\u547D\u4E2D\u7387", "Cache hit rate", "\u0414\u043E\u043B\u044F \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 \u0432 \u043A\u0435\u0448"), value: cacheHitRate(status.usage) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { style: hint4, children: tr("\u5F53\u524D\u8D26\u53F7\u5728\u6B64\u63D2\u4EF6\u4E2D\u7684\u672C\u5730\u7EDF\u8BA1\u3002\u8F93\u5165 token \u5305\u542B\u7F13\u5B58\u547D\u4E2D\uFF1B\u547D\u4E2D\u7387\u4EC5\u7EDF\u8BA1\u670D\u52A1\u7AEF\u63D0\u4F9B\u7F13\u5B58\u8BA1\u91CF\u7684\u8BF7\u6C42\u3002", "Local statistics for the current account in this plugin. Input tokens include cached tokens. The hit rate only covers requests for which the server reports cache usage.", "\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0442\u0435\u043A\u0443\u0449\u0435\u0433\u043E \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430 \u0432 \u044D\u0442\u043E\u043C \u043F\u043B\u0430\u0433\u0438\u043D\u0435. \u0412\u0445\u043E\u0434\u043D\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B \u0432\u043A\u043B\u044E\u0447\u0430\u044E\u0442 \u0442\u043E\u043A\u0435\u043D\u044B \u0438\u0437 \u043A\u0435\u0448\u0430. \u0414\u043E\u043B\u044F \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430\u043C, \u0434\u043B\u044F \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u0441\u0435\u0440\u0432\u0435\u0440 \u0441\u043E\u043E\u0431\u0449\u0438\u043B \u043E\u0431 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438 \u043A\u0435\u0448\u0430.") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Diagnostics, { diagnostics: status.diagnostics, controller, busy }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("details", { style: { paddingTop: 20, borderTop: border3 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("summary", { style: { cursor: "pointer", fontSize: 13 }, children: tr("\u9AD8\u7EA7\u8BBE\u7F6E", "Advanced settings", "\u0414\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { ...spread, alignItems: "flex-start", marginTop: 16 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { flex: "1 1 260px" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: tr("\u5141\u8BB8\u72EC\u7ACB\u8C03\u7528\u4F7F\u7528\u8BA1\u5212", "Allow standalone requests to use the plan", "\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C \u0437\u0430\u043F\u0440\u043E\u0441\u0430\u043C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0443") }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { style: { ...hint4, marginTop: 4 }, children: tr("\u9ED8\u8BA4\u5F00\u542F\uFF0C\u7528\u4E8E\u5DE5\u5177\u81EA\u52A8\u5BA1\u6838\u7B49\u72EC\u7ACB\u8BF7\u6C42\u3002\u5173\u95ED\u540E\uFF0C\u81EA\u52A8\u5BA1\u6838\u53EF\u80FD\u65E0\u6CD5\u8FD0\u884C\u3002", "Enabled by default for standalone requests such as automatic tool reviews. If disabled, automatic reviews may not work.", "\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E \u0434\u043B\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0445 \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 \u0434\u043B\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0432\u044B\u0437\u043E\u0432\u043E\u0432 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432. \u0415\u0441\u043B\u0438 \u043E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u044D\u0442\u0443 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u044C, \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043C\u043E\u0436\u0435\u0442 \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u0442\u044C \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C.") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            import_dsh_client_ui_primitives5.Switch,
            {
              checked: status.allowBackground,
              label: tr("\u5141\u8BB8\u72EC\u7ACB\u8C03\u7528\u4F7F\u7528 ChatGPT \u8BA1\u5212", "Allow standalone requests to use the ChatGPT plan", "\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C \u0437\u0430\u043F\u0440\u043E\u0441\u0430\u043C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0443 ChatGPT"),
              disabled: busy || !status.planEnabled,
              onChange: (allowed) => {
                void controller.run("setBackgroundAllowed", allowed);
              }
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CacheEnhancements, { status, controller, busy })
      ] })
    ] })
  ] });
}
function CacheEnhancements({ status, controller, busy }) {
  const settings = status.cacheSettings ?? {};
  const disabled = busy || !status.planEnabled;
  const update = (patch) => {
    void controller.run("setCacheSettings", { ...settings, ...patch });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { ...spread, alignItems: "center", marginTop: 16 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("label", { htmlFor: "dsh-siwc-cache-ttl", style: { flex: "1 1 260px" }, children: tr("\u7F13\u5B58\u4FDD\u7559\u65F6\u957F (TTL)", "Cache retention time (TTL)", "\u0421\u0440\u043E\u043A \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u043A\u0435\u0448\u0430 (TTL)") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "select",
        {
          id: "dsh-siwc-cache-ttl",
          value: settings.ttl ?? "",
          disabled,
          onChange: (event) => {
            const ttl = event.target.value === "30m" || event.target.value === "12h" ? event.target.value : void 0;
            const next = { ...settings };
            if (ttl) next.ttl = ttl;
            else delete next.ttl;
            void controller.run("setCacheSettings", next);
          },
          style: { color: "inherit", background: "var(--dsw-alias-bg-base, transparent)", border: border3, borderRadius: 6, padding: "6px 10px", font: "inherit" },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: "", children: tr("\u670D\u52A1\u7AEF\u9ED8\u8BA4", "Server default", "\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435") }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: "30m", children: tr("30 \u5206\u949F", "30 minutes", "30 \u043C\u0438\u043D\u0443\u0442") }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: "12h", children: tr("12 \u5C0F\u65F6", "12 hours", "12 \u0447\u0430\u0441\u043E\u0432") })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { ...spread, alignItems: "flex-start", marginTop: 14 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { flex: "1 1 260px" }, children: tr("\u670D\u52A1\u7AEF\u7F13\u5B58\u5BF9\u6BD4\u8BCA\u65AD", "Server-side cache comparison diagnostics", "\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u043A\u0435\u0448\u0430") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        import_dsh_client_ui_primitives5.Switch,
        {
          checked: Boolean(settings.comparisonDiagnostics),
          label: tr("\u542F\u7528\u670D\u52A1\u7AEF\u7F13\u5B58\u5BF9\u6BD4\u8BCA\u65AD", "Enable server-side cache comparison diagnostics", "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u0443\u044E \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0443 \u0441\u0435\u0440\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u043A\u0435\u0448\u0430"),
          disabled,
          onChange: (comparisonDiagnostics) => {
            update({ comparisonDiagnostics });
          }
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { ...spread, alignItems: "flex-start", marginTop: 14 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { flex: "1 1 260px" }, children: tr("\u914D\u7F6E\u589E\u91CF\u8FFD\u52A0", "Incremental configuration updates", "\u041F\u043E\u044D\u0442\u0430\u043F\u043D\u043E\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043A\u043E\u043D\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        import_dsh_client_ui_primitives5.Switch,
        {
          checked: Boolean(settings.configurationUpdate),
          label: tr("\u542F\u7528\u914D\u7F6E\u589E\u91CF\u8FFD\u52A0", "Enable incremental configuration updates", "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u043E\u044D\u0442\u0430\u043F\u043D\u043E\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043A\u043E\u043D\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438"),
          disabled,
          onChange: (configurationUpdate) => {
            update({ configurationUpdate });
          }
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { ...spread, alignItems: "flex-start", marginTop: 14 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { flex: "1 1 260px" }, children: tr("\u5DE5\u5177\u589E\u91CF\u8FFD\u52A0", "Incremental tool additions", "\u041F\u043E\u044D\u0442\u0430\u043F\u043D\u043E\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        import_dsh_client_ui_primitives5.Switch,
        {
          checked: Boolean(settings.toolAdditions),
          label: tr("\u542F\u7528\u5DE5\u5177\u589E\u91CF\u8FFD\u52A0", "Enable incremental tool additions", "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u043E\u044D\u0442\u0430\u043F\u043D\u043E\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432"),
          disabled,
          onChange: (toolAdditions) => {
            update({ toolAdditions });
          }
        }
      )
    ] })
  ] });
}
function Accounts({ status, controller, busy, refreshing }) {
  const [removing, setRemoving] = (0, import_react5.useState)();
  const locked = busy || status.signingIn;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Section, { title: tr("\u8D26\u53F7", "Accounts", "\u0410\u043A\u043A\u0430\u0443\u043D\u0442\u044B"), first: true, action: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.Button, { size: "sm", variant: "ghost", disabled: busy || refreshing, onClick: () => {
    void controller.run("status");
  }, children: refreshing ? tr("\u6B63\u5728\u5237\u65B0\u2026", "Refreshing\u2026", "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435\u2026") : tr("\u5237\u65B0\u72B6\u6001", "Refresh status", "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441") }), children: [
    status.accounts.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("ul", { style: { listStyle: "none", padding: 0, margin: "0 0 16px" }, children: status.accounts.map((account) => {
      const current = account.id === status.activeAccountId;
      const repeatedEmail = account.email && status.accounts.filter((item) => item.email === account.email).length > 1;
      const name = account.email ?? tr(`\u8D26\u53F7 ${account.id.slice(0, 8)}`, `Account ${account.id.slice(0, 8)}`, `\u0410\u043A\u043A\u0430\u0443\u043D\u0442 ${account.id.slice(0, 8)}`);
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("li", { style: { padding: "14px 0", borderBottom: border3 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: spread, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { ...row4, minWidth: 0, flex: "1 1 240px", gap: 10 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { style: { fontWeight: current ? 600 : 400, overflowWrap: "anywhere", minWidth: 0 }, children: [
              name,
              repeatedEmail && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { color: secondary3, fontSize: 12, marginLeft: 8 }, children: account.id.slice(0, 8) })
            ] }),
            current && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.Tag, { tone: "info", children: account.authenticated ? tr("\u5F53\u524D\u4F7F\u7528", "In use", "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F") : tr("\u5F53\u524D\u8D26\u53F7", "Current account", "\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442") }),
            !account.authenticated && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { color: secondary3, fontSize: 12 }, children: tr("\u9700\u8981\u767B\u5F55", "Sign-in required", "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0432\u0445\u043E\u0434") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: row4, children: [
            !current && account.authenticated && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.Button, { size: "sm", variant: "outline", disabled: locked, onClick: () => {
              setRemoving(void 0);
              void controller.run("switchAccount", account.id);
            }, children: tr("\u5207\u6362", "Switch", "\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F") }),
            (!account.authenticated || current || !account.planEnabled) && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.Button, { size: "sm", variant: "ghost", disabled: locked, onClick: () => {
              void controller.run("reauthorizeAccount", account.id);
            }, children: account.authenticated ? tr("\u91CD\u65B0\u6388\u6743", "Reauthorize", "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044E") : tr("\u91CD\u65B0\u767B\u5F55", "Sign in again", "\u0412\u043E\u0439\u0442\u0438 \u0441\u043D\u043E\u0432\u0430") }),
            account.authenticated && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.Button, { size: "sm", variant: "ghost", disabled: locked, onClick: () => {
              setRemoving(account.id);
            }, children: tr("\u9000\u51FA", "Sign out", "\u0412\u044B\u0439\u0442\u0438") })
          ] })
        ] }),
        removing === account.id && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { ...row4, marginTop: 12 }, role: "group", "aria-label": tr("\u786E\u8BA4\u9000\u51FA\u8D26\u53F7", "Confirm account sign-out", "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0432\u044B\u0445\u043E\u0434\u0430 \u0438\u0437 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { fontSize: 12, flex: "1 1 220px" }, children: tr("\u9000\u51FA\u540E\u5C06\u6E05\u9664\u6B64\u8D26\u53F7\u7684\u672C\u673A\u767B\u5F55\u3002", "Signing out will clear this account\u2019s sign-in data on this device.", "\u041F\u0440\u0438 \u0432\u044B\u0445\u043E\u0434\u0435 \u0441 \u044D\u0442\u043E\u0433\u043E \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u0431\u0443\u0434\u0443\u0442 \u0443\u0434\u0430\u043B\u0435\u043D\u044B \u0434\u0430\u043D\u043D\u044B\u0435 \u0432\u0445\u043E\u0434\u0430 \u0432 \u0430\u043A\u043A\u0430\u0443\u043D\u0442.") }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.Button, { size: "sm", variant: "outline", disabled: locked, onClick: () => {
            setRemoving(void 0);
          }, children: tr("\u53D6\u6D88", "Cancel", "\u041E\u0442\u043C\u0435\u043D\u0430") }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.Button, { size: "sm", disabled: locked, onClick: () => {
            setRemoving(void 0);
            void controller.run("removeAccount", account.id);
          }, children: tr("\u786E\u8BA4\u9000\u51FA", "Confirm sign-out", "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0432\u044B\u0445\u043E\u0434") })
        ] })
      ] }, account.id);
    }) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { style: { margin: "0 0 16px", color: secondary3 }, children: tr("\u767B\u5F55 ChatGPT\uFF0C\u4F7F\u7528\u8BA2\u9605\u8BA1\u5212\u4E2D\u7684\u6A21\u578B\u3002", "Sign in to ChatGPT to use the models included in your plan.", "\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0432 ChatGPT, \u0447\u0442\u043E\u0431\u044B \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u043C\u043E\u0434\u0435\u043B\u0438 \u0438\u0437 \u0432\u0430\u0448\u0435\u0439 \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0438.") }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: row4, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.Button, { size: "sm", variant: status.accounts.length ? "outline" : "primary", disabled: locked, onClick: () => {
        void controller.run("addAccount");
      }, children: status.accounts.length ? tr("\u6DFB\u52A0\u8D26\u53F7", "Add account", "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442") : tr("Continue with ChatGPT", "Continue with ChatGPT", "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u0441 ChatGPT") }),
      status.signingIn && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { role: "status", style: { ...hint4, flex: "1 1 180px" }, children: tr("\u8BF7\u5728\u6D4F\u89C8\u5668\u4E2D\u5B8C\u6210\u767B\u5F55\u3002", "Complete sign-in in your browser.", "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u0432\u0445\u043E\u0434 \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.Button, { size: "sm", disabled: busy, onClick: () => {
          void controller.run("cancelSignIn");
        }, children: tr("\u53D6\u6D88\u767B\u5F55", "Cancel sign-in", "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u0445\u043E\u0434") })
      ] })
    ] }),
    status.authenticated && !status.planEnabled && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { role: "status", style: { ...hint4, marginTop: 12 }, children: tr("\u5F53\u524D\u8D26\u53F7\u5C1A\u672A\u6388\u6743\u4F7F\u7528 ChatGPT \u8BA1\u5212\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u5B8C\u6210\u6388\u6743\u3002", "This account has not authorized use of the ChatGPT plan. Sign in again to grant access.", "\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0435\u0449\u0451 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0443 ChatGPT. \u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0441\u043D\u043E\u0432\u0430, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u0435\u0434\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F.") })
  ] });
}
function Models({ status, controller, busy, loading, error }) {
  const [selectedModel, setSelectedModel] = (0, import_react5.useState)("");
  const modelId = status.models.some((model2) => model2.id === selectedModel) ? selectedModel : status.models[0]?.id ?? "";
  const model = status.models.find((model2) => model2.id === modelId);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Section, { title: tr("\u6A21\u578B", "Models", "\u041C\u043E\u0434\u0435\u043B\u0438"), action: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.Button, { size: "sm", variant: "ghost", disabled: busy || loading || !status.planEnabled, onClick: () => {
    void controller.run("refreshModels");
  }, children: loading ? tr("\u6B63\u5728\u5237\u65B0\u2026", "Refreshing\u2026", "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435\u2026") : tr("\u5237\u65B0\u6A21\u578B", "Refresh models", "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u043C\u043E\u0434\u0435\u043B\u0438") }), children: [
    error && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { role: "status", style: hint4, children: localizeError(error) }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { style: { margin: "0 0 12px" }, children: status.models.length ? tr(`${status.models.length} \u4E2A\u6A21\u578B\u53EF\u7528\uFF0C\u804A\u5929\u65F6\u5728 DSH \u6A21\u578B\u9009\u62E9\u5668\u4E2D\u9009\u62E9\u3002`, `Available models: ${status.models.length}. Choose one in the DSH model picker when chatting.`, `\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u043C\u043E\u0434\u0435\u043B\u0435\u0439: ${status.models.length}. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0443\u0436\u043D\u0443\u044E \u0432 \u0441\u043F\u0438\u0441\u043A\u0435 \u043C\u043E\u0434\u0435\u043B\u0435\u0439 DSH \u0432 \u0447\u0430\u0442\u0435.`) : tr("\u6682\u65E0\u6A21\u578B\uFF0C\u8BF7\u5237\u65B0\u6A21\u578B\u76EE\u5F55\u3002", "No models available. Refresh the model list.", "\u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u043C\u043E\u0434\u0435\u043B\u0435\u0439. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u043F\u0438\u0441\u043E\u043A \u043C\u043E\u0434\u0435\u043B\u0435\u0439.") }),
    status.availability === "usage-limited" && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { role: "status", style: { ...hint4, marginBottom: 12 }, children: tr("\u5DF2\u8FBE\u5230\u7528\u91CF\u9650\u5236\uFF0C\u8BF7\u5728 ChatGPT \u4E2D\u67E5\u770B\u989D\u5EA6\uFF0C\u6062\u590D\u540E\u7EE7\u7EED\u5BF9\u8BDD\u3002", "Usage limit reached. Check your quota in ChatGPT and resume the conversation when it resets.", "\u041B\u0438\u043C\u0438\u0442 \u0438\u0441\u0447\u0435\u0440\u043F\u0430\u043D. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043A\u0432\u043E\u0442\u0443 \u0432 ChatGPT \u0438 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435 \u0434\u0438\u0430\u043B\u043E\u0433, \u043A\u043E\u0433\u0434\u0430 \u043E\u043D\u0430 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F.") }),
    status.availability === "unavailable" && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { role: "status", style: { ...hint4, marginBottom: 12 }, children: tr("\u8FDE\u63A5\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u5237\u65B0\u6A21\u578B\u91CD\u8BD5\u3002", "Connection temporarily unavailable. Refresh the model list to try again.", "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u043F\u0438\u0441\u043E\u043A \u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.") }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: row4, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("label", { htmlFor: "dsh-siwc-model", children: tr("\u6A21\u578B", "Model", "\u041C\u043E\u0434\u0435\u043B\u044C") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "select",
        {
          id: "dsh-siwc-model",
          value: modelId,
          disabled: busy || !status.models.length,
          onChange: (event) => {
            setSelectedModel(event.target.value);
          },
          style: { color: "inherit", background: "var(--dsw-alias-bg-base, transparent)", border: border3, borderRadius: 6, padding: "6px 10px", font: "inherit", flex: "1 1 220px", minWidth: 0, maxWidth: "100%" },
          children: [
            !status.models.length && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: "", children: tr("\u8BF7\u5148\u5237\u65B0\u6A21\u578B", "Refresh the model list first", "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u043F\u0438\u0441\u043E\u043A \u043C\u043E\u0434\u0435\u043B\u0435\u0439") }),
            status.models.map((model2) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("option", { value: model2.id, children: [
              model2.name,
              model2.verified ? tr(" \xB7 \u5DF2\u9A8C\u8BC1", " \xB7 Verified", " \xB7 \u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u0430") : ""
            ] }, model2.id))
          ]
        }
      )
    ] }),
    model && status.activeAccountId && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      ContextWindow,
      {
        accountId: status.activeAccountId,
        model,
        controller,
        busy
      },
      `${status.activeAccountId}:${model.id}:${model.contextWindowOverride ?? "default"}`
    ),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("details", { style: { marginTop: 16 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("summary", { style: { cursor: "pointer", fontSize: 13 }, children: tr("\u8FDE\u63A5\u8BCA\u65AD", "Connection diagnostics", "\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { ...row4, marginTop: 14 }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_dsh_client_ui_primitives5.Button, { size: "sm", variant: "outline", disabled: busy || !modelId || !status.planEnabled, onClick: () => {
        void controller.run("probeModel", modelId);
      }, children: tr("\u9A8C\u8BC1\u5F53\u524D\u6A21\u578B", "Verify selected model", "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u0443\u044E \u043C\u043E\u0434\u0435\u043B\u044C") }) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { style: { ...hint4, marginTop: 8 }, children: tr("\u9A8C\u8BC1\u4F1A\u53D1\u9001\u4E00\u6761\u7B80\u77ED\u8BF7\u6C42\uFF0C\u4F7F\u7528\u5C11\u91CF\u8BA1\u5212\u7528\u91CF\u3002", "Verification sends a short request that uses a small amount of your plan quota.", "\u0414\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0431\u0443\u0434\u0435\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0437\u0430\u043F\u0440\u043E\u0441, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0438\u0437\u0440\u0430\u0441\u0445\u043E\u0434\u0443\u0435\u0442 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0443\u044E \u0447\u0430\u0441\u0442\u044C \u043A\u0432\u043E\u0442\u044B \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0438.") })
    ] })
  ] });
}
function Section({ title, action, first, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { "aria-label": title, style: { padding: first ? "0 0 24px" : "24px 0", borderTop: first ? void 0 : border3 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { ...spread, marginBottom: 16 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { style: { fontSize: 14, fontWeight: 600, margin: 0 }, children: title }),
      action
    ] }),
    children
  ] });
}
function cacheHitRate(usage) {
  if (!usage.cacheMeasuredInputTokens || usage.cacheMeasuredTokens === void 0) return "\u2014";
  return `${(usage.cacheMeasuredTokens / usage.cacheMeasuredInputTokens * 100).toFixed(1)}%`;
}
function Usage({ label, value }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("dt", { style: { color: secondary3, fontSize: 12 }, children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("dd", { style: { fontSize: 20, fontWeight: 500, fontVariantNumeric: "tabular-nums", margin: "6px 0 0" }, children: value.toLocaleString() })
  ] });
}

// src/client/QuotaIndicator.tsx
var import_react7 = require("react");

// src/client/QuotaPopover.tsx
var import_react6 = require("react");
var import_dsh_client_ui_primitives6 = require("@deepseek-ai/dsh-client-ui-primitives");
var import_jsx_runtime6 = require("react/jsx-runtime");
function QuotaPopover({ remaining, children }) {
  const anchorRef = (0, import_react6.useRef)(null);
  const panelRef = (0, import_react6.useRef)(null);
  const timer = (0, import_react6.useRef)();
  const [open, setOpen] = (0, import_react6.useState)(false);
  const [pinned, setPinned] = (0, import_react6.useState)(false);
  const id = (0, import_react6.useId)();
  const anchorName = `--siwc-quota-${id.replaceAll(":", "")}`;
  const close = (0, import_react6.useCallback)(() => {
    clearTimeout(timer.current);
    setOpen(false);
    setPinned(false);
  }, []);
  (0, import_react6.useEffect)(() => () => {
    clearTimeout(timer.current);
  }, []);
  (0, import_react6.useLayoutEffect)(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (open) panel.showPopover();
    else if (panel.matches(":popover-open")) panel.hidePopover();
  }, [open]);
  (0, import_react6.useEffect)(() => {
    if (!open) return;
    const outside = (event) => {
      if (event.target instanceof Node && !anchorRef.current?.contains(event.target) && !panelRef.current?.contains(event.target)) close();
    };
    const keydown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close();
      } else if (event.key === "Tab") close();
    };
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("keydown", keydown, true);
    window.addEventListener("blur", close);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("keydown", keydown, true);
      window.removeEventListener("blur", close);
    };
  }, [open, close]);
  const leave = () => {
    clearTimeout(timer.current);
    if (!pinned) timer.current = setTimeout(close, 160);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      import_dsh_client_ui_primitives6.Button,
      {
        ref: anchorRef,
        type: "button",
        size: "sm",
        variant: "ghost",
        "aria-label": tr("\u67E5\u770B\u989D\u5EA6", "View quota", "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043B\u0438\u043C\u0438\u0442\u044B"),
        "aria-expanded": open,
        "aria-controls": id,
        "aria-describedby": open ? id : void 0,
        onMouseEnter: () => {
          clearTimeout(timer.current);
          timer.current = setTimeout(() => {
            setOpen(true);
          }, 180);
        },
        onMouseLeave: leave,
        onFocus: (event) => {
          if (event.currentTarget.matches(":focus-visible")) {
            clearTimeout(timer.current);
            setOpen(true);
          }
        },
        onClick: () => {
          clearTimeout(timer.current);
          if (pinned) close();
          else {
            setPinned(true);
            setOpen(true);
          }
        },
        style: { anchorName, width: 28, minWidth: 28, padding: 0, flexShrink: 0, color: "var(--dsw-alias-label-secondary)" },
        children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("circle", { cx: "12", cy: "12", r: "9", stroke: "currentColor", strokeWidth: "2", opacity: "0.2" }),
          remaining !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "circle",
            {
              cx: "12",
              cy: "12",
              r: "9",
              stroke: "currentColor",
              strokeWidth: "2",
              pathLength: "100",
              strokeDasharray: `${remaining} 100`,
              transform: "rotate(-90 12 12)"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("circle", { cx: "12", cy: "12", r: "2", fill: "currentColor" })
        ] })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "div",
      {
        ref: panelRef,
        id,
        role: "tooltip",
        ...{ popover: "manual" },
        onMouseEnter: () => {
          clearTimeout(timer.current);
        },
        onMouseLeave: leave,
        style: {
          position: "fixed",
          positionAnchor: anchorName,
          top: "max(12px, var(--dsh-frame-overlay-top, 12px))",
          right: "max(12px, anchor(right))",
          bottom: "calc(anchor(top) + 8px)",
          left: 12,
          margin: 0,
          alignSelf: "safe end",
          justifySelf: "safe end",
          width: 244,
          height: "fit-content",
          maxWidth: "calc(100vw - 24px)",
          maxHeight: "calc(100dvh - 24px)",
          overflowY: "auto",
          boxSizing: "border-box",
          padding: 16,
          border: 0,
          borderRadius: 12,
          background: "var(--dsw-alias-bg-layer-1)",
          color: "var(--dsw-alias-label-primary)",
          boxShadow: "var(--dsw-elevation-panel)",
          fontSize: 12,
          lineHeight: 1.5
        },
        children
      }
    )
  ] });
}

// src/client/QuotaIndicator.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var secondary4 = "var(--dsw-alias-label-secondary)";
function QuotaIndicator({ controller, directory }) {
  const model = (0, import_react7.useSyncExternalStore)(directory.subscribe, directory.getSnapshot);
  const { status } = (0, import_react7.useSyncExternalStore)(controller.subscribe, controller.getSnapshot);
  const visible = model.current?.provider === "chatgpt-siwc";
  (0, import_react7.useEffect)(() => visible ? controller.watchQuota() : void 0, [controller, visible]);
  if (!visible || !status?.authenticated) return null;
  const view = quotaIndicator(status, model.current?.model);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(QuotaPopover, { remaining: view.remaining, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { style: { display: "grid", gap: 16 }, children: [
    view.windows.map((window2, index) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { style: { display: "grid", gap: 6 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", gap: 16 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: window2.label }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { style: { fontWeight: 500, fontVariantNumeric: "tabular-nums" }, children: tr(`\u5269\u4F59 ${window2.remaining}%`, `${window2.remaining}% left`, `\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ${window2.remaining}%`) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        "div",
        {
          role: "progressbar",
          "aria-label": tr(`${window2.label}\u5269\u4F59\u989D\u5EA6`, `Remaining quota: ${window2.label}`, `\u041E\u0441\u0442\u0430\u0442\u043E\u043A \u043B\u0438\u043C\u0438\u0442\u0430: ${window2.label}`),
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": window2.remaining,
          style: { height: 5, borderRadius: 3, overflow: "hidden", background: "var(--dsw-alias-interactive-bg-hover)" },
          children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { style: { height: "100%", width: `${window2.remaining}%`, borderRadius: 3, background: "var(--dsw-alias-state-business-primary)" } })
        }
      ),
      window2.resetsAt !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { style: { color: secondary4, fontSize: 11 }, children: resetLabel(formatQuotaTime(window2.resetsAt * 1e3)) })
    ] }, index)),
    view.message && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { style: { color: secondary4 }, children: view.message }),
    (view.credits || view.updatedAt !== void 0) && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { style: { display: "grid", gap: 4, color: secondary4, fontSize: 11 }, children: [
      view.credits && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: view.credits }),
      view.updatedAt !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
        tr("\u66F4\u65B0\u4E8E ", "Updated: ", "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E: "),
        formatQuotaTime(view.updatedAt),
        view.stale ? tr(" \xB7 \u4E0A\u6B21\u7ED3\u679C", " \xB7 Last known result", " \xB7 \u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435") : ""
      ] })
    ] })
  ] }) });
}
function resetLabel(time) {
  return tr(`${time} \u91CD\u7F6E`, `Resets: ${time}`, `\u0421\u0431\u0440\u043E\u0441: ${time}`);
}

// src/client/index.tsx
var import_react8 = require("react");
var import_jsx_runtime8 = require("react/jsx-runtime");
function LocalizedSettings({ controller }) {
  const language = (0, import_react8.useSyncExternalStore)(subscribeLanguage, getPreference);
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }, children: [
      tr("\u63D2\u4EF6\u8BED\u8A00", "Plugin language", "\u042F\u0437\u044B\u043A \u043F\u043B\u0430\u0433\u0438\u043D\u0430"),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("select", { value: language, onChange: (event) => setPreference(event.target.value), children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "auto", children: tr("\u81EA\u52A8", "Automatic", "\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438") }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "ru", children: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "en", children: "English" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("option", { value: "zh", children: "\u4E2D\u6587" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Settings, { controller })
  ] });
}
function LocalizedQuota(props) {
  (0, import_react8.useSyncExternalStore)(subscribeLanguage, getPreference);
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(QuotaIndicator, { ...props });
}
var inject = ["slots", "remote"];
async function apply(ctx) {
  await ctx.remote.$mount(contribution);
  await ctx.inject(["remote.chatgptSiwc"], (ctx2) => {
    const controller = new SiwcController(ctx2.remote.chatgptSiwc);
    ctx2.effect(() => () => controller.dispose());
    ctx2.slots.inject("plugins.bundle.config", () => ctx2.slots.register({
      name: "plugins.bundle.config",
      key: "dsh-plugin-chatgpt-siwc"
    }, () => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(LocalizedSettings, { controller })));
    ctx2.inject(["modelDirectories", "remote.session"], (ctx3) => {
      ctx3.slots.inject("conversation.input.right", () => ctx3.slots.register({
        name: "conversation.input.right",
        id: "chatgpt-siwc-quota",
        inject: (sessionId) => ({ directory: ctx3.modelDirectories.directoryFor(sessionId).store })
      }, ({ directory }) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(LocalizedQuota, { controller, directory })));
    });
    void controller.run("status");
  });
}
return module.exports; } });
