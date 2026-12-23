import { tr } from '../i18n.js';
const connectionCauses = {
    get 'first-use'() { return tr('首次使用', 'First use', 'Первое использование'); },
    get 'idle-expired'() { return tr('空闲期限到期', 'Idle timeout', 'Истекло время простоя'); },
    get 'capacity-evicted'() { return tr('连接容量回收', 'Connection pool at capacity', 'Достигнут лимит соединений в пуле'); },
    get 'credential-rotated'() { return tr('凭据轮换', 'Credentials rotated', 'Смена учётных данных'); },
    get invalidated() { return tr('连接失效清理', 'Invalid connection removed', 'Удалено недействительное соединение'); },
    get cancelled() { return tr('上次生成被停止', 'Previous generation stopped', 'Предыдущая генерация остановлена'); },
    get 'remote-closed'() { return tr('远端关闭', 'Closed by remote host', 'Соединение закрыто удалённой стороной'); },
    get 'socket-error'() { return tr('连接错误', 'Connection error', 'Ошибка соединения'); },
    get timeout() { return tr('连接超时', 'Connection timed out', 'Истекло время ожидания соединения'); },
    get 'send-failed'() { return tr('发送失败', 'Send failed', 'Ошибка отправки'); },
    get 'handshake-failed'() { return tr('握手失败', 'Handshake failed', 'Ошибка согласования соединения'); },
    get 'request-failed'() { return tr('上次请求失败', 'Previous request failed', 'Ошибка предыдущего запроса'); },
    get 'duplicate-idle'() { return tr('同会话多余空闲连接', 'Extra idle connection in this session', 'Лишнее неактивное соединение в этом сеансе'); },
    get 'concurrent-call'() { return tr('同会话并发请求', 'Concurrent request in this session', 'Параллельный запрос в этом сеансе'); },
    get 'planned-rotation'() { return tr('连接寿命主动轮换', 'Scheduled connection renewal', 'Плановое обновление соединения'); },
    get 'connection-limit'() { return tr('达到服务端连接时长上限', 'Server connection lifetime limit reached', 'Достигнут установленный сервером предел времени соединения'); },
    get 'health-check-failed'() { return tr('连接探活失败', 'Connection health check failed', 'Не удалось проверить доступность соединения'); },
    get unknown() { return tr('原因未记录', 'Reason not recorded', 'Причина не записана'); },
};
const disconnectCauses = {
    get 'handshake-failed'() { return tr('握手失败', 'Handshake failed', 'Ошибка согласования соединения'); },
    get 'remote-closed'() { return tr('远端关闭', 'Closed by remote host', 'Соединение закрыто удалённой стороной'); },
    get 'socket-error'() { return tr('连接错误', 'Connection error', 'Ошибка соединения'); },
    get timeout() { return tr('连接超时', 'Connection timed out', 'Истекло время ожидания соединения'); },
    get 'send-failed'() { return tr('发送失败', 'Send failed', 'Ошибка отправки'); },
    get 'health-check-failed'() { return tr('连接探活失败', 'Connection health check failed', 'Не удалось проверить доступность соединения'); },
    get 'connection-limit'() { return tr('达到连接时长上限', 'Connection lifetime limit reached', 'Достигнут предел времени соединения'); },
};
const durabilityLabels = {
    get 'no-candidate'() { return tr('没有可续接的前序响应', 'No previous response to continue from', 'Нет предыдущего ответа для продолжения'); },
    get 'session-missing'() { return tr('未找到会话', 'Session not found', 'Сеанс не найден'); },
    get 'flush-failed'() { return tr('会话历史保存失败', 'Failed to save session history', 'Не удалось сохранить историю сеанса'); },
    get 'history-mismatch'() { return tr('前序响应与当前历史不匹配', 'Previous response does not match the current history', 'Предыдущий ответ не соответствует текущей истории'); },
    get confirmed() { return tr('前序响应已确认保存', 'Previous response confirmed saved', 'Сохранение предыдущего ответа подтверждено'); },
    get error() { return tr('历史确认读取失败', 'Failed to read history for verification', 'Не удалось прочитать историю для проверки'); },
};
const failureLabels = {
    get 'rate-limit'() { return tr('用量或速率限制', 'Usage or rate limit', 'Лимит использования или частоты запросов'); },
    get authentication() { return tr('认证失败', 'Authentication failed', 'Ошибка аутентификации'); },
    get 'context-limit'() { return tr('上下文限制', 'Context limit', 'Лимит контекста'); },
    get 'previous-response'() { return tr('前序响应不可用', 'Previous response unavailable', 'Предыдущий ответ недоступен'); },
    get other() { return tr('其他服务端错误', 'Other server error', 'Другая ошибка сервера'); },
};
const serverStatuses = {
    get completed() { return tr('完成', 'Completed', 'Завершено'); },
    get failed() { return tr('失败', 'Failed', 'Ошибка'); },
    get incomplete() { return tr('未完成', 'Incomplete', 'Не завершено'); },
    get cancelled() { return tr('取消', 'Cancelled', 'Отменено'); },
    get in_progress() { return tr('生成中', 'Generating', 'Идёт генерация'); },
};
const cacheDiagnosticStatuses = {
    get cache_hit() { return tr('命中', 'Hit', 'Попадание'); },
    get cache_miss() { return tr('未命中', 'Miss', 'Промах'); },
    get comparison_response_not_found() { return tr('比较基线响应未找到', 'Baseline response not found', 'Базовый ответ для сравнения не найден'); },
    get unavailable() { return tr('不可用', 'Unavailable', 'Недоступно'); },
};
const cacheDiagnosticReasons = {
    get model() { return tr('模型变更', 'Model changed', 'Изменилась модель'); },
    get service_tier() { return tr('服务档位变更', 'Service tier changed', 'Изменился уровень обслуживания'); },
    get tools() { return tr('工具定义变更', 'Tool definitions changed', 'Изменились определения инструментов'); },
    get reasoning_effort() { return tr('推理强度变更', 'Reasoning effort changed', 'Изменилась глубина рассуждений'); },
    get format() { return tr('输出格式变更', 'Output format changed', 'Изменился формат вывода'); },
    get response_format() { return tr('输出格式变更', 'Output format changed', 'Изменился формат вывода'); },
    get verbosity() { return tr('详略设置变更', 'Verbosity changed', 'Изменилась детализация ответа'); },
    get compaction() { return tr('历史压缩', 'History compacted', 'История сжата'); },
    get prefix_mismatch() { return tr('前缀不匹配', 'Prefix mismatch', 'Префикс не совпадает'); },
    get ttl_expired() { return tr('缓存期限到期', 'Cache expired', 'Истёк срок хранения в кэше'); },
    get cache_evicted() { return tr('缓存已淘汰', 'Cache entry evicted', 'Запись вытеснена из кэша'); },
    get unknown() { return tr('其他或未知原因', 'Other or unknown reason', 'Другая или неизвестная причина'); },
};
const replayReasonLabels = {
    get intact() { return tr('完整保留', 'Fully preserved', 'Сохранено полностью'); },
    get edited() { return tr('内容已编辑', 'Content edited', 'Содержимое изменено'); },
    get compacted() { return tr('已压缩裁剪', 'Compacted or trimmed', 'Сжато или обрезано'); },
    get reordered() { return tr('顺序已调整', 'Reordered', 'Изменён порядок'); },
    get 'scope-changed'() { return tr('授权域已变化', 'Authorization scope changed', 'Изменилась область авторизации'); },
    get 'model-changed'() { return tr('模型已变化', 'Model changed', 'Изменилась модель'); },
    get 'missing-metadata'() { return tr('缺少原生元数据', 'Native metadata missing', 'Отсутствуют исходные метаданные'); },
};
const systemPromptSourceLabels = {
    get 'system-field'() { return tr('顶层指令字段', 'Top-level instructions field', 'Поле инструкций верхнего уровня'); },
    get 'leading-message'() { return tr('前导开发者消息', 'Leading developer message', 'Начальное сообщение разработчика'); },
    get 'in-history'() { return tr('历史内开发者消息', 'Developer message in history', 'Сообщение разработчика в истории'); },
    get none() { return tr('无系统指令', 'No system instructions', 'Нет системных инструкций'); },
};
export function diagnosticExplanation(record) {
    const evidence = routingEvidence(record);
    if (record.durability) {
        const confirmation = record.durability;
        evidence.push(tr(`持久化确认：${durabilityLabels[confirmation.reason]} · 候选 ${confirmation.candidates} 个 / 确认 ${confirmation.confirmed} 个`, `Persistence check: ${durabilityLabels[confirmation.reason]} · Candidates: ${confirmation.candidates} / Confirmed: ${confirmation.confirmed}`, `Проверка сохранения: ${durabilityLabels[confirmation.reason]} · Кандидатов: ${confirmation.candidates} / Подтверждено: ${confirmation.confirmed}`));
    }
    if (record.runtimeId)
        evidence.push(`${tr('本次运行 ', 'Run: ', 'Запуск: ')}${record.runtimeId.slice(0, 12)}`);
    if (record.baselineRequestId)
        evidence.push(`${tr('比较基线请求 ', 'Baseline request: ', 'Запрос для сравнения: ')}${record.baselineRequestId.slice(0, 12)}`);
    for (const decision of record.transport) {
        const connection = decision.connection;
        if (!connection)
            continue;
        const description = connection.state === 'reused' ? tr('复用已有连接', 'Reused existing connection', 'Повторно использовано существующее соединение') : `${tr('新建连接：', 'New connection: ', 'Новое соединение: ')}${connectionCauses[connection.cause]}`;
        const timings = [];
        if (connection.idleMs !== undefined)
            timings.push(`${tr('距上次使用 ', 'Time since last use: ', 'С последнего использования: ')}${elapsed(connection.idleMs)}`);
        if (connection.ageMs !== undefined)
            timings.push(`${tr('连接年龄 ', 'Connection age: ', 'Возраст соединения: ')}${elapsed(connection.ageMs)}`);
        if (connection.socketGeneration !== undefined)
            timings.push(`${tr('连接代次 #', 'Connection generation #', 'Поколение соединения №')}${connection.socketGeneration}`);
        if (connection.closeCode !== undefined)
            timings.push(`${tr('关闭码 ', 'Close code: ', 'Код закрытия: ')}${connection.closeCode}`);
        evidence.push([description, ...timings].join(' · '));
    }
    if (record.replay) {
        const parts = [tr(`原生回放保留：${record.replay.nativeBlocks} / ${record.replay.totalBlocks} 块（降级 ${record.replay.degradedBlocks} 块）`, `Native replay blocks preserved: ${record.replay.nativeBlocks} / ${record.replay.totalBlocks} (degraded: ${record.replay.degradedBlocks})`, `Сохранено блоков в исходном формате: ${record.replay.nativeBlocks} / ${record.replay.totalBlocks} (упрощено: ${record.replay.degradedBlocks})`)];
        if (record.replay.reasons?.length)
            parts.push(`${tr('原因：', 'Reasons: ', 'Причины: ')}${record.replay.reasons.map(reason => replayReasonLabels[reason]).join(tr('、', ', ', ', '))}`);
        evidence.push(parts.join(' · '));
    }
    if (record.timings) {
        const parts = [];
        if (record.timings.firstContentMs !== undefined)
            parts.push(`${tr('首个内容耗时 ', 'Time to first content: ', 'До первых данных: ')}${elapsed(record.timings.firstContentMs)}`);
        if (record.timings.firstTextMs !== undefined)
            parts.push(`${tr('首个正文耗时 ', 'Time to first text: ', 'До первого текста: ')}${elapsed(record.timings.firstTextMs)}`);
        if (parts.length)
            evidence.push(parts.join(' · '));
    }
    if (record.metering) {
        const { reportedInputTokens: input, reportedCachedTokens: cached, reportedOutputTokens: output, reportedCacheWriteTokens: write } = record.metering;
        const counts = [];
        if (input !== undefined)
            counts.push(`${tr('总输入 ', 'Total input: ', 'Всего на входе: ')}${input.toLocaleString()}`);
        if (cached !== undefined)
            counts.push(`${tr('缓存读取 ', 'Cache reads: ', 'Чтение из кэша: ')}${cached.toLocaleString()}`);
        if (write !== undefined)
            counts.push(`${tr('缓存写入 ', 'Cache writes: ', 'Запись в кэш: ')}${write.toLocaleString()}`);
        if (output !== undefined)
            counts.push(`${tr('输出 ', 'Output: ', 'Вывод: ')}${output.toLocaleString()}`);
        if (counts.length)
            evidence.push(`${tr('服务端原始计量：', 'Raw server usage: ', 'Исходные данные сервера об использовании: ')}${counts.join(' / ')}`);
    }
    if (record.request) {
        const request = record.request;
        evidence.push(tr(`请求输入 ${request.inputItems} 条 · 工具 ${request.toolCount} 个`, `Input items: ${request.inputItems} · Tools: ${request.toolCount}`, `Элементов на входе: ${request.inputItems} · Инструментов: ${request.toolCount}`));
        const config = [request.cacheKeyPresent ? tr('已指定缓存路由键', 'Cache routing key specified', 'Ключ маршрутизации кэша задан') : tr('未指定缓存路由键', 'No cache routing key specified', 'Ключ маршрутизации кэша не задан')];
        if (request.cacheRetention)
            config.push(`${tr('保留策略 ', 'Retention policy: ', 'Политика хранения: ')}${request.cacheRetention}`);
        if (request.cacheTtl)
            config.push(`${tr('缓存期限 ', 'Cache lifetime: ', 'Срок хранения в кэше: ')}${request.cacheTtl}`);
        if (request.cacheMode)
            config.push(`${tr('缓存模式 ', 'Cache mode: ', 'Режим кэша: ')}${request.cacheMode}`);
        if (request.comparisonIdPresent)
            config.push(tr('已携带比较基线 ID', 'Baseline ID included', 'Передан идентификатор базы сравнения'));
        evidence.push(config.join(' · '));
    }
    if (record.disconnect) {
        const parts = [`${tr('WebSocket 中断：', 'WebSocket disconnected: ', 'Соединение WebSocket прервано: ')}${disconnectCauses[record.disconnect.cause]}`];
        if (record.disconnect.closeCode !== undefined)
            parts.push(`${tr('关闭码 ', 'Close code: ', 'Код закрытия: ')}${record.disconnect.closeCode}`);
        if (record.disconnect.lastEventType) {
            const seq = record.disconnect.lastEventSequence === undefined ? '' : ` (#${record.disconnect.lastEventSequence})`;
            parts.push(tr(`最后事件 ${record.disconnect.lastEventType}${seq}`, `Last event: ${record.disconnect.lastEventType}${seq}`, `Последнее событие: ${record.disconnect.lastEventType}${seq}`));
        }
        evidence.push(parts.join(' · '));
    }
    if (record.server?.model)
        evidence.push(`${tr('服务端模型 ', 'Server model: ', 'Модель на сервере: ')}${record.server.model}`);
    if (record.server?.reasoningEffort)
        evidence.push(`${tr('服务端推理强度 ', 'Server reasoning effort: ', 'Глубина рассуждений на сервере: ')}${record.server.reasoningEffort}`);
    if (record.server?.status)
        evidence.push(`${tr('服务端状态：', 'Server status: ', 'Статус на сервере: ')}${serverStatuses[record.server.status]}`);
    if (record.server?.failure)
        evidence.push(`${tr('服务端错误类别：', 'Server error category: ', 'Категория ошибки сервера: ')}${failureLabels[record.server.failure]}`);
    if (record.server?.cacheDiagnostics) {
        const diag = record.server.cacheDiagnostics;
        const parts = [`${tr('服务端缓存诊断：', 'Server cache diagnostics: ', 'Диагностика кэша на сервере: ')}${cacheDiagnosticStatuses[diag.status]}`];
        const reasonList = diag.reasons?.length ? diag.reasons : diag.reason ? [diag.reason] : [];
        if (reasonList.length)
            parts.push(`${tr('原因：', 'Reasons: ', 'Причины: ')}${reasonList.map(r => cacheDiagnosticReasons[r]).join(tr('、', ', ', ', '))}`);
        if (diag.reusableTokens !== undefined)
            parts.push(`${tr('可复用 ', 'Reusable tokens: ', 'Токенов для повторного использования: ')}${diag.reusableTokens.toLocaleString()}`);
        if (diag.lostTokens !== undefined)
            parts.push(`${tr('损失 ', 'Lost tokens: ', 'Потеряно токенов: ')}${diag.lostTokens.toLocaleString()}`);
        evidence.push(parts.join(' · '));
    }
    if (record.server?.responseIdHash)
        evidence.push(`${tr('响应标识指纹 ', 'Response ID fingerprint: ', 'Отпечаток идентификатора ответа: ')}${record.server.responseIdHash.slice(0, 12)}`);
    let summary = meteringSummary(record);
    if (record.disconnect && record.outcome === 'failed')
        summary += tr(` · WebSocket 中断（${disconnectCauses[record.disconnect.cause]}）`, ` · WebSocket disconnected (${disconnectCauses[record.disconnect.cause]})`, ` · Соединение WebSocket прервано (${disconnectCauses[record.disconnect.cause]})`);
    if (record.durability?.reason === 'flush-failed')
        summary += tr(' · 会话历史保存失败', ' · Failed to save session history', ' · Не удалось сохранить историю сеанса');
    if (record.durability?.reason === 'history-mismatch')
        summary += tr(' · 前序历史不匹配', ' · Previous history mismatch', ' · Предыдущая история не совпадает');
    return { summary, evidence };
}
function meteringSummary(record) {
    const metering = record.metering;
    if (!metering && record.runtimeId)
        return tr('请求结束前未收到服务端用量', 'No usage data received before the request ended', 'До завершения запроса сервер не передал данные об использовании');
    if (!metering)
        return tr('旧记录：未区分缓存缺失与零', 'Legacy record: missing cache data and zero hits are indistinguishable', 'Старая запись: нельзя отличить отсутствие данных о кэше от нуля попаданий');
    if (metering.usage === 'missing')
        return tr('服务端未提供用量', 'Server did not report usage', 'Сервер не передал данные об использовании');
    if (metering.usage === 'invalid')
        return tr('服务端用量字段无效', 'Invalid usage field from server', 'Сервер передал неверное значение использования');
    if (metering.cache === 'missing')
        return tr('服务端未提供缓存计量', 'Server did not report cache usage', 'Сервер не передал данные об использовании кэша');
    if (metering.cache === 'invalid')
        return tr('服务端缓存计量字段无效', 'Invalid cache usage field from server', 'Сервер передал неверное значение использования кэша');
    if (metering.cache === 'positive')
        return tr('服务端返回缓存命中', 'Server reported a cache hit', 'Сервер сообщил о попадании в кэш');
    const last = record.transport.at(-1);
    const prefix = record.prefix;
    const stable = prefix && ['append', 'unchanged'].includes(prefix.change)
        && !prefix.instructionsChanged && !prefix.toolsChanged && !prefix.settingsChanged;
    if (last?.mode === 'ws-incremental' && stable)
        return tr('连接与前缀稳定，服务端明确返回零命中', 'Connection and prefix stable; server reported zero cache hits', 'Соединение и префикс не изменились, сервер сообщил о нуле попаданий в кэш');
    if (last?.connection?.state === 'new')
        return tr('服务端明确返回零命中，本次新建连接', 'Server reported zero cache hits on a new connection', 'На новом соединении сервер сообщил о нуле попаданий в кэш');
    return tr('服务端明确返回零命中', 'Server reported zero cache hits', 'Сервер сообщил о нуле попаданий в кэш');
}
function routingEvidence(record) {
    const evidence = [];
    const routing = record.routing;
    if (routing) {
        if (routing.previousGapMs !== undefined)
            evidence.push(`${tr('距前次请求 ', 'Time since previous request: ', 'С предыдущего запроса: ')}${elapsed(routing.previousGapMs)}`);
        if (routing.accountChanged)
            evidence.push(tr('聊天账号已变化', 'Chat account changed', 'Сменился аккаунт чата'));
        if (routing.connectionChanged)
            evidence.push(tr('账号连接代次已变化', 'Account connection generation changed', 'Сменилось поколение соединения аккаунта'));
        if (routing.modelChanged)
            evidence.push(tr('请求模型已变化', 'Requested model changed', 'Изменилась запрошенная модель'));
        if (routing.wireSessionChanged)
            evidence.push(tr('发送给服务端的会话标识已变化', 'Session ID sent to the server changed', 'Изменился идентификатор сеанса, отправляемый серверу'));
        evidence.push(tr(`服务端会话指纹 ${routing.wireSessionHash.slice(0, 12)} · 账号连接指纹 ${routing.connectionHash.slice(0, 12)}`, `Server session fingerprint: ${routing.wireSessionHash.slice(0, 12)} · Account connection fingerprint: ${routing.connectionHash.slice(0, 12)}`, `Отпечаток сеанса на сервере: ${routing.wireSessionHash.slice(0, 12)} · Отпечаток соединения аккаунта: ${routing.connectionHash.slice(0, 12)}`));
    }
    if (record.prefix?.instructionsChanged)
        evidence.push(tr('系统指令指纹已变化', 'System instructions fingerprint changed', 'Изменился отпечаток системных инструкций'));
    if (record.prefix?.toolsChanged)
        evidence.push(tr('工具定义指纹已变化', 'Tool definitions fingerprint changed', 'Изменился отпечаток определений инструментов'));
    if (record.prefix?.settingsChanged)
        evidence.push(tr('请求设置指纹已变化', 'Request settings fingerprint changed', 'Изменился отпечаток параметров запроса'));
    if (record.prefix?.change === 'changed')
        evidence.push(tr('已有输入前缀已变化', 'Existing input prefix changed', 'Изменился префикс предыдущего ввода'));
    if (record.prefix?.expectedOutputMatched === false)
        evidence.push(tr('上一轮完成输出在本次回放时发生变化', 'Previous output changed during replay', 'При повторной передаче изменился результат предыдущего шага'));
    if (record.prefix?.systemPromptSource)
        evidence.push(`${tr('系统提示来源：', 'System prompt source: ', 'Источник системного промпта: ')}${systemPromptSourceLabels[record.prefix.systemPromptSource]}`);
    if (record.prefixSkipped)
        evidence.push(tr('输入超过诊断预算，本次跳过前缀比较', 'Input exceeds the diagnostic budget; prefix comparison skipped', 'Ввод превышает лимит диагностики, сравнение префиксов пропущено'));
    return evidence;
}
function elapsed(milliseconds) {
    if (milliseconds < 60_000)
        return tr(`${(milliseconds / 1000).toFixed(1)} 秒`, `${(milliseconds / 1000).toFixed(1)} s`, `${(milliseconds / 1000).toFixed(1)} с`);
    return tr(`${(milliseconds / 60_000).toFixed(1)} 分钟`, `${(milliseconds / 60_000).toFixed(1)} min`, `${(milliseconds / 60_000).toFixed(1)} мин`);
}
