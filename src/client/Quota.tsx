import { useEffect, useState, type CSSProperties } from 'react'
import { Button } from '@deepseek-ai/dsh-client-ui-primitives'
import type { SiwcStatus } from '../api/types.js'
import { getLocale, tr } from '../i18n.js'
import type { QuotaBucket, QuotaSnapshot } from '../quota/types.js'
import { QuotaAssociation } from './QuotaAssociation.js'
import type { SiwcController } from './controller.js'
import { localizeError } from './errors.js'
import { quotaDuration } from './quota-indicator.js'

const secondary = 'var(--dsw-alias-text-secondary)'
const border = '1px solid var(--dsw-alias-border-default, color-mix(in srgb, currentColor 14%, transparent))'
const row: CSSProperties = { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }
const hint: CSSProperties = { fontSize: 12, lineHeight: 1.6, color: secondary, margin: 0 }

export function Quota({controller, status, pending, refreshing, error}: {controller: SiwcController; status: SiwcStatus; pending?: string; refreshing?: boolean; error?: string}) {
  useEffect(() => controller.watchQuota(), [controller])
  const [confirmation, setConfirmation] = useState<{action: 'disconnect' | 'remove'; id?: string}>()
  const codex = status.quota?.codex
  const accounts = status.quota?.accounts
  const selectedId = status.quota?.selectedAccountId
  const connecting = codex?.state === 'connecting'
  const busy = Boolean(pending) || status.signingIn
  const connected = Boolean(codex?.snapshot || codex?.email || codex?.state === 'ready')
  useEffect(() => { setConfirmation(undefined) }, [selectedId])
  const bound = accounts?.find(account => account.linkedToCurrent)
  const boundIndex = accounts?.findIndex(account => account.linkedToCurrent) ?? -1
  const activeAccount = status.accounts.find(account => account.id === status.activeAccountId)
  const title = tr('订阅额度', 'Subscription quota', 'Лимиты подписки')
  const chatEmail = activeAccount?.email ? ` ${activeAccount.email}` : ''
  return <section aria-label={title} style={{borderTop: border, padding: '24px 0'}}>
    <div style={{...row, justifyContent: 'space-between', marginBottom: 16}}>
      <h3 style={{fontSize: 14, fontWeight: 600, margin: 0}}>{title}</h3>
      <Button size="sm" variant="ghost" disabled={busy || connecting || refreshing} onClick={() => { void controller.run('refreshQuota') }}>
        {refreshing ? tr('正在刷新…', 'Refreshing…', 'Обновление…') : tr('刷新额度', 'Refresh quota', 'Обновить лимиты')}
      </Button>
    </div>
    {error && <p role="status" style={hint}>{localizeError(error)}</p>}
    <div style={{display: 'grid', gap: 12}}>
      {accounts && accounts.length > 0 && <div style={row}>
        <label htmlFor="dsh-siwc-quota-account" style={{fontSize: 13}}>{tr('额度账号', 'Quota account', 'Аккаунт для проверки лимитов')}</label>
        <select id="dsh-siwc-quota-account" value={selectedId ?? ''} disabled={busy}
          onChange={event => { if (event.target.value) void controller.run('selectCodexQuota', event.target.value) }}
          style={{color: 'inherit', background: 'var(--dsw-alias-bg-base, transparent)', border, borderRadius: 6, padding: '6px 10px', font: 'inherit', minWidth: 180, maxWidth: '100%'}}>
          <option value="" disabled>{tr('选择额度账号', 'Select a quota account', 'Выберите аккаунт для проверки лимитов')}</option>
          {accounts.map((account, index) => <option key={account.id} value={account.id}>
            {account.email ?? quotaAccount(index + 1)}{account.planType ? ` · ${account.planType}` : ''}{account.linkedToCurrent ? tr(' · 已关联', ' · Linked', ' · Привязан') : ''}{account.state === 'connecting' ? tr(' · 登录中', ' · Signing in', ' · Выполняется вход') : ''}
          </option>)}
        </select>
      </div>}
      {bound && <p style={hint}>{tr(`当前聊天账号${chatEmail}关联：`, `Current chat account${chatEmail} is linked to: `, `К текущему аккаунту чата${chatEmail} привязан: `)}{bound.email ?? quotaAccount(boundIndex + 1)}</p>}
      {!accounts && codex?.email && <p style={hint}>{codex.email}{codex.planType ? ` · ${codex.planType}` : ''}</p>}
      <div style={row}>
        {connecting
          ? <Button size="sm" disabled={Boolean(pending)} onClick={() => { void controller.run('cancelCodexQuota') }}>{tr('取消登录', 'Cancel sign-in', 'Отменить вход')}</Button>
          : <>
            <Button size="sm" variant="outline" disabled={busy}
              onClick={() => { void controller.run(accounts ? 'addCodexQuota' : 'connectCodexQuota') }}>{tr('添加额度账号', 'Add quota account', 'Добавить аккаунт для проверки лимитов')}</Button>
            {selectedId && !connected && <Button size="sm" variant="ghost" disabled={busy}
              onClick={() => { void controller.run('connectCodexQuota') }}>{tr('登录所选账号', 'Sign in to selected account', 'Войти в выбранный аккаунт')}</Button>}
            {connected && <Button size="sm" variant="ghost" disabled={busy}
              onClick={() => { setConfirmation({action: 'disconnect', id: selectedId}) }}>{tr('退出登录', 'Sign out', 'Выйти')}</Button>}
            {selectedId && <Button size="sm" variant="ghost" disabled={busy}
              onClick={() => { setConfirmation({action: 'remove', id: selectedId}) }}>{tr('删除账号', 'Remove account', 'Удалить аккаунт')}</Button>}
          </>}
      </div>
      {connecting && <p role="status" style={hint}>{tr('请在浏览器中完成 Codex 登录。', 'Finish signing in to Codex in your browser.', 'Завершите вход в Codex в браузере.')}</p>}
      {!connected && !connecting && !accounts?.length && <p style={hint}>{tr('添加额度账号后，可将它关联到当前聊天账号。', 'After adding a quota account, you can link it to the current chat account.', 'Добавьте аккаунт для проверки лимитов, чтобы привязать его к текущему аккаунту чата.')}</p>}
      <QuotaAssociation controller={controller} status={status} busy={busy || Boolean(refreshing)} />
      {codex?.snapshot && <Snapshot snapshot={codex.snapshot} label={tr('所选额度账号', 'Selected quota account', 'Выбранный аккаунт для проверки лимитов')} />}
      {codex?.error && <p role="status" style={hint}>{localizeError(codex.error)}</p>}
      {confirmation && <div style={row} role="group" aria-label={confirmation.action === 'remove'
        ? tr('确认删除额度账号', 'Confirm quota account removal', 'Подтверждение удаления аккаунта для проверки лимитов')
        : tr('确认退出额度连接', 'Confirm quota account sign-out', 'Подтверждение выхода из аккаунта для проверки лимитов')}>
        <span style={{...hint, flex: '1 1 220px'}}>{confirmation.action === 'remove'
          ? tr('删除此额度账号并解除它的关联？', 'Remove this quota account and unlink it?', 'Удалить этот аккаунт для проверки лимитов и отменить привязку?')
          : tr('退出此额度账号并解除它的关联？', 'Sign out of this quota account and unlink it?', 'Выйти из этого аккаунта для проверки лимитов и отменить привязку?')}</span>
        <Button size="sm" variant="ghost" disabled={busy} onClick={() => { setConfirmation(undefined) }}>{tr('取消', 'Cancel', 'Отмена')}</Button>
        <Button size="sm" variant="outline" disabled={busy || confirmation.id !== selectedId} onClick={() => {
          const action = confirmation.action
          const id = confirmation.id
          setConfirmation(undefined)
          if (action === 'remove' && id) void controller.run('removeCodexQuota', id)
          else if (action === 'disconnect') void controller.run('disconnectCodexQuota')
        }}>{confirmation.action === 'remove' ? tr('确认删除', 'Confirm removal', 'Подтвердить удаление') : tr('确认退出', 'Confirm sign-out', 'Подтвердить выход')}</Button>
      </div>}
    </div>
  </section>
}

function Snapshot({snapshot, label}: {snapshot: QuotaSnapshot; label: string}) {
  return <div aria-label={label} style={{display: 'grid', gap: 14}}>
    {snapshot.buckets.map(bucket => <div key={bucket.id} style={{display: 'grid', gap: 10}}>
      <div style={row}>
        <span style={{fontSize: 13, fontWeight: 500}}>{bucket.name ?? (bucket.id === 'codex' ? 'Codex' : bucket.id)}</span>
        {bucket.planType && <span style={hint}>{bucket.planType}</span>}
      </div>
      {bucket.windows.map((window, index) => {
        const remaining = Math.round((100 - window.usedPercent) * 10) / 10
        const period = quotaDuration(window.windowDurationMins)
        const windowLabel = tr(`${period}额度`, `Quota for ${period}`, `Лимит на ${period}`)
        const remainingLabel = tr(`剩余 ${remaining}%`, `${remaining}% left`, `Осталось ${remaining}%`)
        const reset = window.resetsAt && dateTime(window.resetsAt * 1000)
        return <div key={index} style={{display: 'grid', gap: 5}}>
          <div style={{...row, justifyContent: 'space-between', fontSize: 12}}>
            <span>{windowLabel}</span>
            <span style={{fontVariantNumeric: 'tabular-nums'}}>{remainingLabel}</span>
          </div>
          <progress value={remaining} max={100} aria-label={tr(`${label} ${windowLabel}${remainingLabel}`, `${label}, ${windowLabel}: ${remainingLabel}`, `${label}, ${windowLabel}: ${remainingLabel}`)}
            style={{display: 'block', width: '100%', height: 6, accentColor: 'var(--dsw-alias-text-primary)'}} />
          {reset && <p style={hint}>{tr(`${reset}重置`, `Resets: ${reset}`, `Сброс: ${reset}`)}</p>}
        </div>
      })}
      {bucket.credits && <p style={hint}>{creditsLabel(bucket.credits)}</p>}
      {!bucket.windows.length && !bucket.credits && <p style={hint}>{tr('暂未提供额度窗口。', 'No quota periods available.', 'Нет данных о периодах действия лимитов.')}</p>}
    </div>)}
    {!snapshot.buckets.length && <p style={hint}>{tr('服务暂未提供额度数据。', 'The service has not provided quota data yet.', 'Сервис пока не предоставил данные о лимитах.')}</p>}
    <p style={hint}>{tr('更新于 ', 'Updated: ', 'Обновлено: ')}{dateTime(snapshot.updatedAt)}</p>
  </div>
}

function quotaAccount(number: number): string {
  return tr(`额度账号 ${number}`, `Quota account ${number}`, `Аккаунт для проверки лимитов ${number}`)
}

function dateTime(timestamp: number): string {
  const date = new Date(timestamp)
  return Number.isNaN(date.getTime()) ? tr('时间待更新', 'Time unavailable', 'Время неизвестно') : date.toLocaleString(getLocale(), {month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit'})
}

function creditsLabel(credits: NonNullable<QuotaBucket['credits']>): string {
  if (credits.unlimited) return tr('积分不限量', 'Unlimited credits', 'Безлимитные кредиты')
  if (credits.balance !== undefined) return tr(`可用积分：${credits.balance}`, `Available credits: ${credits.balance}`, `Доступно кредитов: ${credits.balance}`)
  return tr('积分余额暂未提供', 'Credit balance unavailable', 'Баланс кредитов недоступен')
}
