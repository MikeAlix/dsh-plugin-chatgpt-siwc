import { tr } from '../i18n.js'
import { localizeError } from './errors.js'
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { Button } from '@deepseek-ai/dsh-client-ui-primitives'
import {
  exportDiagnosticsCsv,
  exportDiagnosticsJson,
  findReconnectBaseline,
  recordCacheWriteTokens,
  recordOtherInputTokens,
  unifiedMetrics,
  type UnifiedDiagnosticMetrics,
} from '../diagnostics/export.js'
import type { DiagnosticsFilter, DiagnosticsSnapshot, RequestCategory, RequestDiagnostic } from '../diagnostics/types.js'
import type { SiwcController } from './controller.js'
import { diagnosticExplanation } from './diagnostic-explanation.js'

const secondary = 'var(--dsw-alias-text-secondary)'
const border = '1px solid var(--dsw-alias-border-default, color-mix(in srgb, currentColor 14%, transparent))'
const hint: CSSProperties = {margin: 0, color: secondary, fontSize: 12, lineHeight: 1.6}
const row: CSSProperties = {display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12}
const cell: CSSProperties = {padding: '9px 10px', textAlign: 'left', borderBottom: border, verticalAlign: 'top', whiteSpace: 'nowrap'}
const selectStyle: CSSProperties = {fontSize: 12, padding: '4px 8px', borderRadius: 4, border, background: 'transparent', color: 'inherit'}
const categories: Record<RequestCategory, string> = {
  get conversation() { return tr('主会话', 'Main session', 'Основной сеанс') },
  get subagent() { return tr('子智能体', 'Subagent', 'Субагент') },
  get compaction() { return tr('上下文压缩', 'Context compaction', 'Сжатие контекста') },
  get 'session-title'() { return tr('会话标题', 'Session title', 'Заголовок сеанса') },
  get independent() { return tr('独立调用', 'Standalone call', 'Отдельный вызов') },
  get 'connection-test'() { return tr('连接验证', 'Connection test', 'Проверка соединения') },
}
const modes: Record<RequestDiagnostic['transport'][number]['mode'], string> = {
  get 'ws-full'() { return tr('WebSocket 全量', 'WebSocket (full)', 'WebSocket (полный запрос)') },
  get 'ws-incremental'() { return tr('WebSocket 增量', 'WebSocket (incremental)', 'WebSocket (только изменения)') },
  get 'http-fallback'() { return tr('HTTP 回退', 'HTTP fallback', 'Переход на HTTP') },
  http: 'HTTP',
  get 'not-started'() { return tr('尚未发送', 'Not sent yet', 'Ещё не отправлено') },
}
const reasons: Record<string, string> = {
  get 'cold-connection'() { return tr('新连接', 'New connection', 'Новое соединение') },
  get 'no-baseline'() { return tr('没有续接基线', 'No baseline for continuation', 'Нет исходных данных для продолжения') },
  get 'unconfirmed-response'() { return tr('前序响应未确认持久化', 'Previous response not confirmed saved', 'Сохранение предыдущего ответа не подтверждено') },
  get 'settings-changed'() { return tr('请求设置变化', 'Request settings changed', 'Изменились параметры запроса') },
  get 'prefix-changed'() { return tr('历史前缀变化', 'History prefix changed', 'Изменился префикс истории') },
  get continued() { return tr('增量续接', 'Incremental continuation', 'Продолжение с передачей изменений') },
  get 'previous-response-missing'() { return tr('服务端前序响应失效', 'Previous response expired on the server', 'Предыдущий ответ на сервере больше недоступен') },
  get 'socket-fallback'() { return tr('连接失败后回退', 'Fallback after connection failure', 'Резервный режим после ошибки соединения') },
  get 'independent-call'() { return tr('无会话归属', 'No associated session', 'Вне сеанса') },
  get 'websocket-disabled'() { return tr('WebSocket 已关闭', 'WebSocket disabled', 'WebSocket отключён') },
  get 'not-started'() { return tr('尚未发送', 'Not sent yet', 'Ещё не отправлено') },
  get 'ws-cooldown'() { return tr('WebSocket 冷却期', 'WebSocket cooldown', 'Пауза перед повторным подключением WebSocket') },
  get 'planned-rotation'() { return tr('连接寿命主动轮换', 'Scheduled connection renewal', 'Плановое обновление соединения') },
  get 'connection-limit'() { return tr('达到连接时长上限', 'Connection lifetime limit reached', 'Достигнут предел времени соединения') },
  get 'health-check-failed'() { return tr('连接探活失败', 'Connection health check failed', 'Не удалось проверить доступность соединения') },
}
const outcomes: Record<RequestDiagnostic['outcome'], string> = {
  get completed() { return tr('完成', 'Completed', 'Завершено') },
  get failed() { return tr('失败', 'Failed', 'Ошибка') },
  get cancelled() { return tr('取消', 'Cancelled', 'Отменено') },
}

export function Diagnostics({diagnostics, controller, busy}: {
  diagnostics?: DiagnosticsSnapshot
  controller: SiwcController
  busy: boolean
}) {
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [modelFilter, setModelFilter] = useState<string>('all')
  const [reasonFilter, setReasonFilter] = useState<string>('all')
  const [exportStatus, setExportStatus] = useState<'failed' | {format: string; size?: number}>()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState<{source: DiagnosticsSnapshot; key: string; snapshot: DiagnosticsSnapshot}>()
  const [queryFailed, setQueryFailed] = useState(false)
  const queryError = queryFailed ? tr('诊断查询失败，请刷新重试。', 'Could not load diagnostics. Refresh and try again.', 'Не удалось загрузить диагностику. Обновите данные и повторите попытку.') : undefined

  const hasFilter = categoryFilter !== 'all' || modelFilter !== 'all' || reasonFilter !== 'all'
  const filterKey = JSON.stringify([categoryFilter, modelFilter, reasonFilter])
  const currentQuery = query?.source === diagnostics && query?.key === filterKey ? query : undefined
  const selected = currentQuery?.snapshot ?? (hasFilter ? undefined : diagnostics)
  const recent = selected?.recent ?? []
  const records = selected?.records ?? recent
  const models = diagnostics?.models ?? [...new Set((diagnostics?.recent ?? []).map(record => record.model))]
  const metrics = selected?.metrics ?? unifiedMetrics(records)
  const loading = open && !currentQuery && !queryError

  useEffect(() => {
    if (!open || !diagnostics) return
    let active = true
    setQueryFailed(false)
    setExportStatus(undefined)
    const filter: DiagnosticsFilter = {category: categoryFilter as RequestCategory | 'all', model: modelFilter, reason: reasonFilter}
    void controller.queryDiagnostics(filter).then(snapshot => {
      if (active) setQuery({source: diagnostics, key: filterKey, snapshot})
    }).catch(() => {
      if (active) setQueryFailed(true)
    })
    return () => { active = false }
  }, [open, diagnostics, controller, categoryFilter, modelFilter, reasonFilter, filterKey])

  const handleExport = async (kind: 'json' | 'csv') => {
    if (!currentQuery) return
    try {
      const content = kind === 'json'
        ? exportDiagnosticsJson(currentQuery.snapshot)
        : exportDiagnosticsCsv(currentQuery.snapshot)
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(content)
        setExportStatus({format: kind.toUpperCase()})
      } else {
        setExportStatus({format: kind.toUpperCase(), size: content.length})
      }
    } catch {
      setExportStatus('failed')
    }
  }

  const retained = `${diagnostics?.retained ?? 0} / ${diagnostics?.limit ?? 2000}`
  const storageError = selected?.storageError ?? diagnostics?.storageError
  return <details style={{borderTop: border, padding: '20px 0'}} onToggle={event => setOpen(event.currentTarget.open)}>
    <summary style={{cursor: 'pointer', fontSize: 13}}>{tr('缓存诊断', 'Cache diagnostics', 'Диагностика кэша')}</summary>
    <div style={{display: 'grid', gap: 16, marginTop: 16}}>
      <div style={row}>
        <p style={hint}>
          {tr(`已保留 ${retained} 条请求`, `Requests retained: ${retained}`, `Сохранено запросов: ${retained}`)}
          {hasFilter && selected ? tr(` · 匹配 ${selected.retained} 条`, ` · Matching: ${selected.retained}`, ` · По фильтру: ${selected.retained}`) : ''}
          {selected?.since ? `${tr(' · 自 ', ' · Since ', ' · С ')}${dateTime(selected.since)}` : ''}
        </p>
        <div style={{display: 'flex', gap: 8, flexWrap: 'wrap'}}>
          {diagnostics && diagnostics.retained > 0 && <>
            <Button size="sm" variant="ghost" disabled={busy || !currentQuery} onClick={() => { void handleExport('json') }}>{tr('复制 JSON', 'Copy JSON', 'Копировать JSON')}</Button>
            <Button size="sm" variant="ghost" disabled={busy || !currentQuery} onClick={() => { void handleExport('csv') }}>{tr('复制 CSV', 'Copy CSV', 'Копировать CSV')}</Button>
          </>}
          <Button size="sm" variant="ghost" disabled={busy} onClick={() => { void controller.run('status') }}>{tr('刷新诊断', 'Refresh diagnostics', 'Обновить диагностику')}</Button>
        </div>
      </div>
      {exportStatus && <p role="status" style={hint}>{exportStatus === 'failed'
        ? tr('导出失败', 'Export failed', 'Ошибка экспорта')
        : exportStatus.size === undefined
          ? tr(`已复制 ${exportStatus.format} 到剪贴板`, `Copied ${exportStatus.format} to clipboard`, `${exportStatus.format} скопирован в буфер обмена`)
          : tr(`已生成 ${exportStatus.format}（${exportStatus.size} 字节）`, `Generated ${exportStatus.format} (${exportStatus.size} bytes)`, `Создан ${exportStatus.format} (${exportStatus.size} Б)`)}</p>}
      {loading && <p role="status" style={hint}>{tr('正在读取全部匹配记录…', 'Loading all matching records…', 'Загрузка всех подходящих записей…')}</p>}
      {queryError && <p role="status" style={hint}>{localizeError(queryError)}</p>}
      <p style={hint}>{tr('只记录统计与哈希；已有任务不追溯。独立调用的具体来源未识别。', 'Only statistics and hashes are recorded. Earlier tasks are not included. The source of standalone calls is unknown.', 'Сохраняются только статистика и хэши. Данные по прежним задачам не собираются задним числом. Источник отдельных вызовов неизвестен.')}</p>
      {storageError && <p role="status" style={hint}>{localizeError(storageError)}</p>}
      {!diagnostics?.retained ? <p style={hint}>{tr('发起新任务后，可在这里查看缓存用量和续接决策。', 'Start a new task to see cache usage and continuation decisions here.', 'Начните новую задачу, чтобы увидеть статистику кэша и решения о продолжении запросов.')}</p> : <>
        <Table label={tr('按请求类型汇总缓存诊断', 'Cache diagnostics by request type', 'Диагностика кэша по типу запроса')} headings={[
          tr('请求类型', 'Request type', 'Тип запроса'),
          tr('已计量 / 请求数', 'Measured / Total', 'С данными / Всего'),
          tr('失败或取消', 'Failed or cancelled', 'Ошибки или отмены'),
          tr('未缓存输入', 'Uncached input', 'Ввод вне кэша'),
          tr('缓存命中', 'Cache hits', 'Попадания в кэш'),
          tr('缓存写入', 'Cache writes', 'Запись в кэш'),
          tr('输出', 'Output', 'Вывод'),
          tr('累计请求耗时', 'Total request time', 'Суммарное время запросов'),
        ]}>
          {(selected?.groups ?? []).map(group => <tr key={group.category}>
            <th scope="row" style={{...cell, fontWeight: 400}}>{categories[group.category]}</th>
            <td style={cell}>{group.measuredRequests} / {group.requests}</td>
            <td style={cell}>{group.failed}</td>
            <td style={cell}>{format(group.inputTokens - group.cachedTokens)}</td>
            <td style={cell}>{hitRate(group.inputTokens, group.cachedTokens)}</td>
            <td style={cell}>{group.cacheWriteTokens === undefined ? '—' : format(group.cacheWriteTokens)}</td>
            <td style={cell}>{format(group.outputTokens)}</td>
            <td style={cell}>{duration(group.durationMs)}</td>
          </tr>)}
        </Table>
        <p style={hint}>{tr('命中率按已计量的输入 token 计算；耗时为各请求累计值，并行请求的耗时会重叠。', 'The hit rate is based on measured input tokens. Durations are summed, so parallel requests count overlapping time separately.', 'Доля попаданий рассчитана по учтённым входным токенам. Время запросов суммируется, поэтому у параллельных запросов пересекающиеся интервалы учитываются несколько раз.')}</p>
        <Decisions reasonsList={selected?.reasons ?? []} metrics={metrics} />
        <FilterBar
          categoryFilter={categoryFilter} onCategory={setCategoryFilter}
          modelFilter={modelFilter} onModel={setModelFilter} models={models}
          reasonFilter={reasonFilter} onReason={setReasonFilter} reasonsList={diagnostics.reasons.map(r => r.reason)}
        />
        <Recent records={recent} allRecords={records} />
      </>}
    </div>
  </details>
}

function FilterBar(props: {
  categoryFilter: string; onCategory: (v: string) => void
  modelFilter: string; onModel: (v: string) => void; models: string[]
  reasonFilter: string; onReason: (v: string) => void; reasonsList: string[]
}) {
  return <div style={{...row, justifyContent: 'flex-start', gap: 10, fontSize: 12}}>
    <label>{tr('类型', 'Type', 'Тип')} <select style={selectStyle} value={props.categoryFilter} onChange={e => props.onCategory(e.target.value)}>
      <option value="all">{tr('全部', 'All', 'Все')}</option>
      {Object.entries(categories).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
    </select></label>
    <label>{tr('模型', 'Model', 'Модель')} <select style={selectStyle} value={props.modelFilter} onChange={e => props.onModel(e.target.value)}>
      <option value="all">{tr('全部', 'All', 'Все')}</option>
      {props.models.map(m => <option key={m} value={m}>{m}</option>)}
    </select></label>
    <label>{tr('连接事件', 'Connection event', 'Событие соединения')} <select style={selectStyle} value={props.reasonFilter} onChange={e => props.onReason(e.target.value)}>
      <option value="all">{tr('全部', 'All', 'Все')}</option>
      {props.reasonsList.map(r => <option key={r} value={r}>{reasons[r] ?? r}</option>)}
    </select></label>
  </div>
}

function Decisions({reasonsList, metrics}: {reasonsList: {reason: string; requests: number}[]; metrics: UnifiedDiagnosticMetrics}) {
  return <div style={{display: 'grid', gap: 8}}>
    <strong style={{fontSize: 12, fontWeight: 500}}>{tr('续接决策与样本统计', 'Continuation decisions and sample statistics', 'Решения о продолжении запросов и статистика выборки')}</strong>
    <div style={{...row, justifyContent: 'flex-start', gap: '6px 18px', fontSize: 12}}>
      {reasonsList.map(item => <span key={item.reason}>{reasons[item.reason] ?? item.reason}{tr('：', ': ', ': ')}{item.requests}</span>)}
      {!reasonsList.length && <span style={hint}>{tr('暂未记录传输决策。', 'No transport decisions recorded yet.', 'Решения о способе передачи пока не записаны.')}</span>}
    </div>
    <p style={hint}>
      {tr('缓存读取率：', 'Cache read rate: ', 'Доля чтения из кэша: ')}{metrics.cacheReadRate === undefined ? tr('未知', 'Unknown', 'Неизвестно') : `${(metrics.cacheReadRate * 100).toFixed(1)}%`}
      {' · '}{tr('计量覆盖率：', 'Metering coverage: ', 'Доля запросов с данными: ')}{metrics.meteringCoverageRate === undefined ? tr('未知', 'Unknown', 'Неизвестно') : `${(metrics.meteringCoverageRate * 100).toFixed(1)}%`}
      {' · '}{tr('其他输入量：', 'Other input tokens: ', 'Прочие входные токены: ')}{metrics.otherInputTokens === undefined ? tr('未知', 'Unknown', 'Неизвестно') : format(metrics.otherInputTokens)}
      {metrics.missingCacheSamples > 0 ? tr(` · 缓存计量缺失样本 ${metrics.missingCacheSamples} 条`, ` · Samples without cache data: ${metrics.missingCacheSamples}`, ` · Записей без данных о кэше: ${metrics.missingCacheSamples}`) : ''}
    </p>
  </div>
}

function Recent({records, allRecords}: {records: RequestDiagnostic[]; allRecords: RequestDiagnostic[]}) {
  return <div style={{display: 'grid', gap: 8}}>
    <strong style={{fontSize: 12, fontWeight: 500}}>{tr(`最近 ${records.length} 条请求`, `Recent requests: ${records.length}`, `Последние запросы: ${records.length}`)}</strong>
    <Table label={tr('最近请求的缓存和传输详情', 'Cache and transport details for recent requests', 'Кэш и передача данных в последних запросах')} headings={[
      tr('时间 / 模型', 'Time / Model', 'Время / Модель'),
      tr('类型 / 状态', 'Type / Status', 'Тип / Статус'),
      tr('未缓存 / 缓存 / 输出', 'Uncached / Cached / Output', 'Вне кэша / В кэше / Вывод'),
      tr('命中率', 'Hit rate', 'Доля попаданий'),
      tr('耗时', 'Duration', 'Время'),
      tr('传输与前缀', 'Transport and prefix', 'Передача и префикс'),
    ]}>
      {records.map(record => {
        const previous = findReconnectBaseline(record, allRecords)
        return <tr key={record.id}>
          <td style={cell}><div>{dateTime(record.startedAt)}</div><div style={{color: secondary, maxWidth: 220, overflowWrap: 'anywhere', whiteSpace: 'normal'}}>{record.model}</div></td>
          <td style={cell}><div>{categories[record.category]}</div><div style={{color: secondary}}>{outcomes[record.outcome]}</div></td>
          <td style={cell}>{usageText(record)}</td>
          <td style={cell}>{hitRate(record.inputTokens, record.cachedTokens)}</td>
          <td style={cell}>{duration(record.durationMs)}</td>
          <td style={{...cell, minWidth: 220, maxWidth: 360, whiteSpace: 'normal'}}><RequestDetails record={record} previous={previous} /></td>
        </tr>
      })}
    </Table>
  </div>
}

function usageText(record: RequestDiagnostic): string {
  if (record.inputTokens === undefined) return tr('未返回用量', 'Usage not reported', 'Нет данных об использовании')
  const output = record.outputTokens === undefined ? '—' : format(record.outputTokens)
  if (record.cachedTokens === undefined) return `${format(record.inputTokens)} ${tr('总输入 / 缓存未提供', 'total input / cache not reported', 'всего на входе / нет данных о кэше')} / ${output}`
  const write = recordCacheWriteTokens(record)
  const other = recordOtherInputTokens(record)
  const uncached = other !== undefined ? `${format(other)} ${tr('其他', 'other', 'прочих')} + ${format(write!)} ${tr('写入', 'writes', 'записано')}` : format(record.inputTokens - record.cachedTokens)
  return `${uncached} / ${format(record.cachedTokens)} / ${output}`
}

function RequestDetails({record, previous}: {record: RequestDiagnostic; previous?: RequestDiagnostic}) {
  const prefix = record.prefix
  const explanation = diagnosticExplanation(record)
  return <details>
    <summary style={{cursor: 'pointer'}}>{explanation.summary}</summary>
    <div style={{display: 'grid', gap: 5, marginTop: 8}}>
      {explanation.evidence.map((line, index) => <span key={index}>{line}</span>)}
      {record.transport.map((decision, index) => <span key={index}>
        {modes[decision.mode]}{tr('：', ': ', ': ')}{reasons[decision.reason] ?? decision.reason}
        {decision.firstDifference === undefined ? '' : `${tr('，首个不同条目 ', ', first differing item: ', ', первое отличие в элементе №')}${decision.firstDifference + 1}`}
      </span>)}
      {previous && (record.routing?.connectionChanged || record.transport.some(t => t.connection?.state === 'new')) && (
        <span style={{color: secondary}}>
          {tr(`同会话前序对照（${previous.id.slice(0, 8)}）： 前次命中 `, `Same session (${previous.id.slice(0, 8)}): previous hit rate `, `В этом сеансе (${previous.id.slice(0, 8)}): прежняя доля попаданий `)}
          {hitRate(previous.inputTokens, previous.cachedTokens)} → {tr('本次 ', 'current ', 'сейчас ')}{hitRate(record.inputTokens, record.cachedTokens)}
          {record.timings?.firstContentMs !== undefined ? `${tr(' · 首内容 ', ' · First content: ', ' · До первых данных: ')}${duration(record.timings.firstContentMs)}` : ''}
        </span>
      )}
      {prefix && <>
        <span>
          {tr(`输入 ${prefix.itemCount} 条`, `Input items: ${prefix.itemCount}`, `Элементов на входе: ${prefix.itemCount}`)}
          {prefix.previousItemCount === undefined ? '' : tr(`，前次 ${prefix.previousItemCount} 条`, `, previous: ${prefix.previousItemCount}`, `, ранее: ${prefix.previousItemCount}`)}
          {prefix.sharedItems === undefined ? '' : tr(`，相同前缀 ${prefix.sharedItems} 条`, `, shared prefix: ${prefix.sharedItems}`, `, общий префикс: ${prefix.sharedItems}`)}
        </span>
        {prefix.firstDifference !== undefined && <span>{tr('首个不同条目：', 'First differing item: ', 'Первое отличие в элементе №')}{prefix.firstDifference + 1}</span>}
        <Hash label={tr('指令', 'Instructions', 'инструкций')} value={prefix.instructionsHash} />
        <Hash label={tr('工具', 'Tools', 'инструментов')} value={prefix.toolsHash} />
        <Hash label={tr('设置', 'Settings', 'настроек')} value={prefix.settingsHash} />
        {prefix.policyHash && <Hash label={tr('策略', 'Policy', 'политики')} value={prefix.policyHash} />}
        <Hash label={tr('输入', 'Input', 'ввода')} value={prefix.inputHash} />
      </>}
    </div>
  </details>
}

function Hash({label, value}: {label: string; value: string}) {
  return <span style={{color: secondary}}>{tr(`${label}哈希：`, `${label} hash: `, `Хэш ${label}: `)}<code>{value.slice(0, 12)}</code></span>
}
function Table({label, headings, children}: {label: string; headings: string[]; children: ReactNode}) {
  return <div role="region" aria-label={label} tabIndex={0} style={{overflowX: 'auto', maxWidth: '100%'}}>
    <table style={{width: '100%', borderCollapse: 'collapse', fontSize: 12, fontVariantNumeric: 'tabular-nums'}}>
      <thead><tr>{headings.map(heading => <th key={heading} scope="col" style={{...cell, color: secondary, fontWeight: 500}}>{heading}</th>)}</tr></thead>
      <tbody>{children}</tbody>
    </table>
  </div>
}
function hitRate(input?: number, cached?: number): string {
  return input === undefined || cached === undefined || input === 0 ? '—' : `${(cached / input * 100).toFixed(1)}%`
}
function format(value: number): string { return value.toLocaleString() }
function duration(milliseconds: number): string {
  if (milliseconds < 60_000) return `${(milliseconds / 1000).toFixed(1)} ${tr('秒', 's', 'с')}`
  const seconds = Math.round(milliseconds / 1000)
  return `${Math.floor(seconds / 60)} ${tr('分', 'min', 'мин')} ${seconds % 60} ${tr('秒', 's', 'с')}`
}
function dateTime(timestamp: number): string { return new Date(timestamp).toLocaleString(undefined, {month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit'}) }
