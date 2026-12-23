import type { SiwcStatus } from '../api/types.js'
import { getLocale, tr } from '../i18n.js'
import { localizeError } from './errors.js'

export interface QuotaIndicatorView {
  remaining?: number
  windows: {label: string; remaining: number; resetsAt?: number}[]
  credits?: string
  updatedAt?: number
  message?: string
  stale?: boolean
}

export function quotaIndicator(status: SiwcStatus, model?: string): QuotaIndicatorView {
  const current = status.quota?.current
  const snapshot = current?.snapshot
  if (!snapshot) return {windows: [], message: current
    ? (current.error != null ? localizeError(current.error) : tr('额度暂不可用，请在插件设置中刷新。', 'Quota unavailable. Refresh it in the plugin settings.', 'Данные о лимитах недоступны. Обновите их в настройках плагина.'))
    : tr('请在插件设置中关联额度。', 'Link a quota account in the plugin settings.', 'Привяжите аккаунт для проверки лимитов в настройках плагина.')}
  const modelBucket = model ? snapshot.buckets.find(bucket => bucket.model === model || bucket.id === model) : undefined
  const shared = snapshot.buckets.find(bucket => bucket.id === 'codex')
  const only = snapshot.buckets.length === 1 && !snapshot.buckets[0].model ? snapshot.buckets[0] : undefined
  const bucket = modelBucket ?? shared ?? only
  if (!bucket) return {windows: [], message: tr('暂未提供当前模型的额度。', 'Quota unavailable for this model.', 'Лимиты этой модели пока неизвестны.'), updatedAt: snapshot.updatedAt}
  const windows = bucket.windows.map(window => ({
    label: windowLabel(window.windowDurationMins),
    remaining: Math.round((100 - window.usedPercent) * 10) / 10,
    ...(window.resetsAt === undefined ? {} : {resetsAt: window.resetsAt}),
  }))
  const view: QuotaIndicatorView = {windows, updatedAt: snapshot.updatedAt}
  if (windows.length) view.remaining = Math.min(...windows.map(window => window.remaining))
  if (bucket.credits?.unlimited) view.credits = tr('积分不限量', 'Unlimited credits', 'Безлимитные кредиты')
  else if (bucket.credits?.balance !== undefined) view.credits = tr(`可用积分 ${bucket.credits.balance}`, `Available credits: ${bucket.credits.balance}`, `Доступно кредитов: ${bucket.credits.balance}`)
  if (!windows.length && !view.credits) view.message = tr('暂未提供额度窗口。', 'No quota periods available.', 'Нет данных о периодах действия лимитов.')
  if (current.state !== 'ready') view.stale = true
  return view
}

function windowLabel(minutes: number): string {
  if (minutes === 10080) return tr('每周', 'Weekly', 'За неделю')
  return quotaDuration(minutes)
}

export function quotaDuration(minutes: number): string {
  if (minutes >= 1440 && minutes % 1440 === 0) return tr(`${minutes / 1440} 天`, `${minutes / 1440} d`, `${minutes / 1440} дн.`)
  if (minutes >= 60 && minutes % 60 === 0) return tr(`${minutes / 60} 小时`, `${minutes / 60} h`, `${minutes / 60} ч`)
  return tr(`${minutes} 分钟`, `${minutes} min`, `${minutes} мин`)
}

export function formatQuotaTime(timestamp: number): string {
  return new Date(timestamp).toLocaleString(getLocale(), {
    month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false,
  })
}
