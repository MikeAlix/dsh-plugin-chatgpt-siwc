const key = 'dsh-plugin-chatgpt-siwc.language';
const listeners = new Set();
export function resolveLocale(tag) {
    const language = tag.toLowerCase().split(/[-_]/)[0];
    return language === 'zh' || language === 'ru' ? language : 'en';
}
function readPreference() {
    try {
        const saved = window.localStorage.getItem(key);
        if (saved === 'en' || saved === 'ru' || saved === 'zh')
            return saved;
    }
    catch { /* Storage may be disabled. */ }
    return 'auto';
}
let preference = typeof window === 'undefined' ? 'auto' : readPreference();
export const getPreference = () => preference;
export function getLocale() {
    if (preference !== 'auto')
        return preference;
    if (typeof document === 'undefined')
        return 'zh'; // Preserve upstream non-browser output.
    return resolveLocale(document.documentElement.lang || navigator.language || 'en');
}
export function subscribeLanguage(listener) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}
export function setPreference(next) {
    preference = next;
    if (typeof window !== 'undefined') {
        try {
            window.localStorage.setItem(key, next);
        }
        catch { /* Keep the in-memory choice. */ }
    }
    listeners.forEach(listener => listener());
}
export function tr(zh, en, ru) {
    const locale = getLocale();
    return locale === 'ru' ? ru : locale === 'en' ? en : zh;
}
