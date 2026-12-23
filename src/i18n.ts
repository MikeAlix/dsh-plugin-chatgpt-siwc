export type Locale = 'en' | 'ru' | 'zh'
type Preference = Locale | 'auto'
const key = 'dsh-plugin-chatgpt-siwc.language'
const listeners = new Set<() => void>()

export function resolveLocale(tag: string): Locale {
  const language = tag.toLowerCase().split(/[-_]/)[0]
  return language === 'zh' || language === 'ru' ? language : 'en'
}

function readPreference(): Preference {
  try {
    const saved = window.localStorage.getItem(key)
    if (saved === 'en' || saved === 'ru' || saved === 'zh') return saved
  } catch { /* Storage may be disabled. */ }
  return 'auto'
}

let preference: Preference = typeof window === 'undefined' ? 'auto' : readPreference()
export const getPreference = () => preference
export function getLocale(): Locale {
  if (preference !== 'auto') return preference
  if (typeof document === 'undefined') return 'zh' // Preserve upstream non-browser output.
  return resolveLocale(document.documentElement.lang || navigator.language || 'en')
}

export function subscribeLanguage(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function setPreference(next: Preference) {
  preference = next
  if (typeof window !== 'undefined') {
    try { window.localStorage.setItem(key, next) } catch { /* Keep the in-memory choice. */ }
  }
  listeners.forEach(listener => listener())
}

export function tr(zh: string, en: string, ru: string): string {
  const locale = getLocale()
  return locale === 'ru' ? ru : locale === 'en' ? en : zh
}
