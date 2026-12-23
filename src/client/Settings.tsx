import { useEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { Button, Switch, Tag } from '@deepseek-ai/dsh-client-ui-primitives'
import type { SiwcStatus } from '../api/types.js'
import type { SiwcController } from './controller.js'
import { Quota } from './Quota.js'
import { ContextWindow } from './ContextWindow.js'
import { Diagnostics } from './Diagnostics.js'
import { tr } from '../i18n.js'
import { localizeError } from './errors.js'

const usageUrl = 'https://chatgpt.com/settings/usage'
const secondary = 'var(--dsw-alias-text-secondary)'
const border = '1px solid var(--dsw-alias-border-default, color-mix(in srgb, currentColor 14%, transparent))'
const row: CSSProperties = { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }
const spread: CSSProperties = { ...row, justifyContent: 'space-between', columnGap: 20 }
const hint: CSSProperties = { margin: 0, color: secondary, fontSize: 12, lineHeight: 1.6 }

export function Settings({ controller }: { controller: SiwcController }) {
  const { status, pending, error, statusPending, quotaPending, modelsPending, quotaError, modelsError } = useSyncExternalStore(controller.subscribe, controller.getSnapshot)
  useEffect(() => {
    let loaded = false
    const loadModels = () => {
      const current = controller.getSnapshot()
      if (loaded || !current.status || current.pending || current.modelsPending) return
      loaded = true
      if (current.status.authenticated && current.status.planEnabled && !current.status.models.length) void controller.run('refreshModels')
    }
    const unsubscribe = controller.subscribe(loadModels)
    void controller.run('status').then(loadModels)
    return unsubscribe
  }, [controller])
  const busy = Boolean(pending)
  if (!status) return <div role="status" style={{ fontSize: 14 }}>
    {error ? localizeError(error) : tr('正在读取连接状态…', 'Checking connection status…', 'Проверка подключения…')}
    {error && <Button size="sm" onClick={() => { void controller.run('status') }}>{tr('重试', 'Retry', 'Повторить')}</Button>}
  </div>
  const connectionError = error ?? status.error
  return (
    <div style={{ color: 'var(--dsw-alias-text-primary)', fontSize: 14, lineHeight: 1.5, maxWidth: 720, width: '100%', minWidth: 0 }} aria-label={tr('ChatGPT 连接设置', 'ChatGPT connection settings', 'Настройки подключения к ChatGPT')} aria-busy={busy}>
      {connectionError && <p role="alert" style={{ margin: '0 0 20px', overflowWrap: 'anywhere' }}>{localizeError(connectionError)}</p>}
      <Accounts status={status} controller={controller} busy={busy} refreshing={statusPending} />
      {status.authenticated && <Models key={status.activeAccountId} status={status} controller={controller} busy={busy} loading={modelsPending} error={modelsError} />}
      <Quota status={status} controller={controller} pending={pending} refreshing={quotaPending} error={quotaError} />
      {status.authenticated && <>
        <Section title={tr('用量', 'Usage', 'Использование')} action={<a href={usageUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12 }}>{tr('在 ChatGPT 中查看', 'View in ChatGPT', 'Посмотреть в ChatGPT')}</a>}>
          <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(125px, 1fr))', gap: '20px 16px', margin: '0 0 14px' }}>
            <Usage label={tr('完成请求', 'Completed requests', 'Выполнено запросов')} value={status.usage.requests} />
            <Usage label={tr('输入 token', 'Input tokens', 'Входные токены')} value={status.usage.inputTokens} />
            <Usage label={tr('输出 token', 'Output tokens', 'Выходные токены')} value={status.usage.outputTokens} />
            <Usage label={tr('缓存 token', 'Cached tokens', 'Токены из кеша')} value={status.usage.cachedTokens} />
            <Usage label={tr('缓存命中率', 'Cache hit rate', 'Доля попаданий в кеш')} value={cacheHitRate(status.usage)} />
          </dl>
          <p style={hint}>{tr('当前账号在此插件中的本地统计。输入 token 包含缓存命中；命中率仅统计服务端提供缓存计量的请求。', 'Local statistics for the current account in this plugin. Input tokens include cached tokens. The hit rate only covers requests for which the server reports cache usage.', 'Локальная статистика текущего аккаунта в этом плагине. Входные токены включают токены из кеша. Доля попаданий рассчитана только по запросам, для которых сервер сообщил об использовании кеша.')}</p>
        </Section>
        <Diagnostics diagnostics={status.diagnostics} controller={controller} busy={busy} />
        <details style={{ paddingTop: 20, borderTop: border }}>
          <summary style={{ cursor: 'pointer', fontSize: 13 }}>{tr('高级设置', 'Advanced settings', 'Дополнительные настройки')}</summary>
          <div style={{ ...spread, alignItems: 'flex-start', marginTop: 16 }}>
            <div style={{ flex: '1 1 260px' }}>
              <span>{tr('允许独立调用使用计划', 'Allow standalone requests to use the plan', 'Разрешить отдельным запросам использовать подписку')}</span>
              <p style={{ ...hint, marginTop: 4 }}>{tr('默认开启，用于工具自动审核等独立请求。关闭后，自动审核可能无法运行。', 'Enabled by default for standalone requests such as automatic tool reviews. If disabled, automatic reviews may not work.', 'По умолчанию включено для отдельных запросов, например для автоматической проверки вызовов инструментов. Если отключить эту возможность, автоматическая проверка может перестать работать.')}</p>
            </div>
            <Switch checked={status.allowBackground} label={tr('允许独立调用使用 ChatGPT 计划', 'Allow standalone requests to use the ChatGPT plan', 'Разрешить отдельным запросам использовать подписку ChatGPT')} disabled={busy || !status.planEnabled}
              onChange={allowed => { void controller.run('setBackgroundAllowed', allowed) }} />
          </div>
          <CacheEnhancements status={status} controller={controller} busy={busy} />
        </details>
      </>}
    </div>
  )
}

function CacheEnhancements({ status, controller, busy }: { status: SiwcStatus; controller: SiwcController; busy: boolean }) {
  const settings = status.cacheSettings ?? {}
  const disabled = busy || !status.planEnabled
  const update = (patch: SiwcStatus['cacheSettings']) => {
    void controller.run('setCacheSettings', { ...settings, ...patch })
  }
  return <>
    <div style={{ ...spread, alignItems: 'center', marginTop: 16 }}>
      <label htmlFor="dsh-siwc-cache-ttl" style={{ flex: '1 1 260px' }}>{tr('缓存保留时长 (TTL)', 'Cache retention time (TTL)', 'Срок хранения кеша (TTL)')}</label>
      <select id="dsh-siwc-cache-ttl" value={settings.ttl ?? ''} disabled={disabled}
        onChange={event => {
          const ttl = event.target.value === '30m' || event.target.value === '12h' ? event.target.value : undefined
          const next = { ...settings }
          if (ttl) next.ttl = ttl
          else delete next.ttl
          void controller.run('setCacheSettings', next)
        }}
        style={{ color: 'inherit', background: 'var(--dsw-alias-bg-base, transparent)', border, borderRadius: 6, padding: '6px 10px', font: 'inherit' }}>
        <option value="">{tr('服务端默认', 'Server default', 'По умолчанию на сервере')}</option>
        <option value="30m">{tr('30 分钟', '30 minutes', '30 минут')}</option>
        <option value="12h">{tr('12 小时', '12 hours', '12 часов')}</option>
      </select>
    </div>
    <div style={{ ...spread, alignItems: 'flex-start', marginTop: 14 }}>
      <span style={{ flex: '1 1 260px' }}>{tr('服务端缓存对比诊断', 'Server-side cache comparison diagnostics', 'Сравнительная диагностика серверного кеша')}</span>
      <Switch checked={Boolean(settings.comparisonDiagnostics)} label={tr('启用服务端缓存对比诊断', 'Enable server-side cache comparison diagnostics', 'Включить сравнительную диагностику серверного кеша')} disabled={disabled}
        onChange={comparisonDiagnostics => { update({ comparisonDiagnostics }) }} />
    </div>
    <div style={{ ...spread, alignItems: 'flex-start', marginTop: 14 }}>
      <span style={{ flex: '1 1 260px' }}>{tr('配置增量追加', 'Incremental configuration updates', 'Поэтапное обновление конфигурации')}</span>
      <Switch checked={Boolean(settings.configurationUpdate)} label={tr('启用配置增量追加', 'Enable incremental configuration updates', 'Включить поэтапное обновление конфигурации')} disabled={disabled}
        onChange={configurationUpdate => { update({ configurationUpdate }) }} />
    </div>
    <div style={{ ...spread, alignItems: 'flex-start', marginTop: 14 }}>
      <span style={{ flex: '1 1 260px' }}>{tr('工具增量追加', 'Incremental tool additions', 'Поэтапное добавление инструментов')}</span>
      <Switch checked={Boolean(settings.toolAdditions)} label={tr('启用工具增量追加', 'Enable incremental tool additions', 'Включить поэтапное добавление инструментов')} disabled={disabled}
        onChange={toolAdditions => { update({ toolAdditions }) }} />
    </div>
  </>
}

function Accounts({ status, controller, busy, refreshing }: { status: SiwcStatus; controller: SiwcController; busy: boolean; refreshing?: boolean }) {
  const [removing, setRemoving] = useState<string>()
  const locked = busy || status.signingIn
  return <Section title={tr('账号', 'Accounts', 'Аккаунты')} first action={<Button size="sm" variant="ghost" disabled={busy || refreshing} onClick={() => { void controller.run('status') }}>{refreshing ? tr('正在刷新…', 'Refreshing…', 'Обновление…') : tr('刷新状态', 'Refresh status', 'Обновить статус')}</Button>}>
    {status.accounts.length > 0 ? <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 16px' }}>
      {status.accounts.map((account) => {
        const current = account.id === status.activeAccountId
        const repeatedEmail = account.email && status.accounts.filter(item => item.email === account.email).length > 1
        const name = account.email ?? tr(`账号 ${account.id.slice(0, 8)}`, `Account ${account.id.slice(0, 8)}`, `Аккаунт ${account.id.slice(0, 8)}`)
        return <li key={account.id} style={{ padding: '14px 0', borderBottom: border }}>
          <div style={spread}>
            <div style={{ ...row, minWidth: 0, flex: '1 1 240px', gap: 10 }}>
              <span style={{ fontWeight: current ? 600 : 400, overflowWrap: 'anywhere', minWidth: 0 }}>{name}{repeatedEmail && <span style={{ color: secondary, fontSize: 12, marginLeft: 8 }}>{account.id.slice(0, 8)}</span>}</span>
              {current && <Tag tone="info">{account.authenticated ? tr('当前使用', 'In use', 'Используется') : tr('当前账号', 'Current account', 'Текущий аккаунт')}</Tag>}
              {!account.authenticated && <span style={{ color: secondary, fontSize: 12 }}>{tr('需要登录', 'Sign-in required', 'Требуется вход')}</span>}
            </div>
            <div style={row}>
              {!current && account.authenticated && <Button size="sm" variant="outline" disabled={locked} onClick={() => { setRemoving(undefined); void controller.run('switchAccount', account.id) }}>{tr('切换', 'Switch', 'Переключиться')}</Button>}
              {(!account.authenticated || current || !account.planEnabled) && <Button size="sm" variant="ghost" disabled={locked} onClick={() => { void controller.run('reauthorizeAccount', account.id) }}>{account.authenticated ? tr('重新授权', 'Reauthorize', 'Повторить авторизацию') : tr('重新登录', 'Sign in again', 'Войти снова')}</Button>}
              {account.authenticated && <Button size="sm" variant="ghost" disabled={locked} onClick={() => { setRemoving(account.id) }}>{tr('退出', 'Sign out', 'Выйти')}</Button>}
            </div>
          </div>
          {removing === account.id && <div style={{ ...row, marginTop: 12 }} role="group" aria-label={tr('确认退出账号', 'Confirm account sign-out', 'Подтверждение выхода из аккаунта')}>
            <span style={{ fontSize: 12, flex: '1 1 220px' }}>{tr('退出后将清除此账号的本机登录。', 'Signing out will clear this account’s sign-in data on this device.', 'При выходе с этого устройства будут удалены данные входа в аккаунт.')}</span>
            <Button size="sm" variant="outline" disabled={locked} onClick={() => { setRemoving(undefined) }}>{tr('取消', 'Cancel', 'Отмена')}</Button>
            <Button size="sm" disabled={locked} onClick={() => { setRemoving(undefined); void controller.run('removeAccount', account.id) }}>{tr('确认退出', 'Confirm sign-out', 'Подтвердить выход')}</Button>
          </div>}
        </li>
      })}
    </ul> : <p style={{ margin: '0 0 16px', color: secondary }}>{tr('登录 ChatGPT，使用订阅计划中的模型。', 'Sign in to ChatGPT to use the models included in your plan.', 'Войдите в ChatGPT, чтобы использовать модели из вашей подписки.')}</p>}
    <div style={row}>
      <Button size="sm" variant={status.accounts.length ? 'outline' : 'primary'} disabled={locked} onClick={() => { void controller.run('addAccount') }}>
        {status.accounts.length ? tr('添加账号', 'Add account', 'Добавить аккаунт') : tr('Continue with ChatGPT', 'Continue with ChatGPT', 'Продолжить с ChatGPT')}
      </Button>
      {status.signingIn && <>
        <span role="status" style={{ ...hint, flex: '1 1 180px' }}>{tr('请在浏览器中完成登录。', 'Complete sign-in in your browser.', 'Завершите вход в браузере.')}</span>
        <Button size="sm" disabled={busy} onClick={() => { void controller.run('cancelSignIn') }}>{tr('取消登录', 'Cancel sign-in', 'Отменить вход')}</Button>
      </>}
    </div>
    {status.authenticated && !status.planEnabled && <p role="status" style={{ ...hint, marginTop: 12 }}>{tr('当前账号尚未授权使用 ChatGPT 计划，请重新登录完成授权。', 'This account has not authorized use of the ChatGPT plan. Sign in again to grant access.', 'Текущий аккаунт ещё не разрешил использовать подписку ChatGPT. Войдите снова, чтобы предоставить доступ.')}</p>}
  </Section>
}

function Models({ status, controller, busy, loading, error }: { status: SiwcStatus; controller: SiwcController; busy: boolean; loading?: boolean; error?: string }) {
  const [selectedModel, setSelectedModel] = useState('')
  const modelId = status.models.some(model => model.id === selectedModel) ? selectedModel : status.models[0]?.id ?? ''
  const model = status.models.find(model => model.id === modelId)
  return <Section title={tr('模型', 'Models', 'Модели')} action={<Button size="sm" variant="ghost" disabled={busy || loading || !status.planEnabled} onClick={() => { void controller.run('refreshModels') }}>{loading ? tr('正在刷新…', 'Refreshing…', 'Обновление…') : tr('刷新模型', 'Refresh models', 'Обновить модели')}</Button>}>
    {error && <p role="status" style={hint}>{localizeError(error)}</p>}
    <p style={{ margin: '0 0 12px' }}>{status.models.length ? tr(`${status.models.length} 个模型可用，聊天时在 DSH 模型选择器中选择。`, `Available models: ${status.models.length}. Choose one in the DSH model picker when chatting.`, `Доступно моделей: ${status.models.length}. Выберите нужную в списке моделей DSH в чате.`) : tr('暂无模型，请刷新模型目录。', 'No models available. Refresh the model list.', 'Нет доступных моделей. Обновите список моделей.')}</p>
    {status.availability === 'usage-limited' && <p role="status" style={{ ...hint, marginBottom: 12 }}>{tr('已达到用量限制，请在 ChatGPT 中查看额度，恢复后继续对话。', 'Usage limit reached. Check your quota in ChatGPT and resume the conversation when it resets.', 'Лимит исчерпан. Проверьте квоту в ChatGPT и продолжите диалог, когда она восстановится.')}</p>}
    {status.availability === 'unavailable' && <p role="status" style={{ ...hint, marginBottom: 12 }}>{tr('连接暂时不可用，请刷新模型重试。', 'Connection temporarily unavailable. Refresh the model list to try again.', 'Подключение временно недоступно. Обновите список моделей и повторите попытку.')}</p>}
    <div style={row}>
      <label htmlFor="dsh-siwc-model">{tr('模型', 'Model', 'Модель')}</label>
      <select id="dsh-siwc-model" value={modelId} disabled={busy || !status.models.length} onChange={event => { setSelectedModel(event.target.value) }}
        style={{ color: 'inherit', background: 'var(--dsw-alias-bg-base, transparent)', border, borderRadius: 6, padding: '6px 10px', font: 'inherit', flex: '1 1 220px', minWidth: 0, maxWidth: '100%' }}>
        {!status.models.length && <option value="">{tr('请先刷新模型', 'Refresh the model list first', 'Сначала обновите список моделей')}</option>}
        {status.models.map(model => <option key={model.id} value={model.id}>{model.name}{model.verified ? tr(' · 已验证', ' · Verified', ' · Проверена') : ''}</option>)}
      </select>
    </div>
    {model && status.activeAccountId && <ContextWindow
      key={`${status.activeAccountId}:${model.id}:${model.contextWindowOverride ?? 'default'}`}
      accountId={status.activeAccountId} model={model} controller={controller} busy={busy} />}
    <details style={{marginTop: 16}}>
      <summary style={{ cursor: 'pointer', fontSize: 13 }}>{tr('连接诊断', 'Connection diagnostics', 'Диагностика подключения')}</summary>
      <div style={{ ...row, marginTop: 14 }}>
        <Button size="sm" variant="outline" disabled={busy || !modelId || !status.planEnabled} onClick={() => { void controller.run('probeModel', modelId) }}>{tr('验证当前模型', 'Verify selected model', 'Проверить выбранную модель')}</Button>
      </div>
      <p style={{ ...hint, marginTop: 8 }}>{tr('验证会发送一条简短请求，使用少量计划用量。', 'Verification sends a short request that uses a small amount of your plan quota.', 'Для проверки будет отправлен короткий запрос, который израсходует небольшую часть квоты подписки.')}</p>
    </details>
  </Section>
}

function Section({ title, action, first, children }: { title: string; action?: ReactNode; first?: boolean; children: ReactNode }) {
  return <section aria-label={title} style={{ padding: first ? '0 0 24px' : '24px 0', borderTop: first ? undefined : border }}>
    <div style={{ ...spread, marginBottom: 16 }}>
      <h3 style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>{title}</h3>
      {action}
    </div>
    {children}
  </section>
}

function cacheHitRate(usage: SiwcStatus['usage']): string {
  if (!usage.cacheMeasuredInputTokens || usage.cacheMeasuredTokens === undefined) return '—'
  return `${(usage.cacheMeasuredTokens / usage.cacheMeasuredInputTokens * 100).toFixed(1)}%`
}

function Usage({ label, value }: { label: string; value: number | string }) {
  return <div><dt style={{ color: secondary, fontSize: 12 }}>{label}</dt><dd style={{ fontSize: 20, fontWeight: 500, fontVariantNumeric: 'tabular-nums', margin: '6px 0 0' }}>{value.toLocaleString()}</dd></div>
}
