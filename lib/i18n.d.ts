export type Locale = 'en' | 'ru' | 'zh';
type Preference = Locale | 'auto';
export declare function resolveLocale(tag: string): Locale;
export declare const getPreference: () => Preference;
export declare function getLocale(): Locale;
export declare function subscribeLanguage(listener: () => void): () => void;
export declare function setPreference(next: Preference): void;
export declare function tr(zh: string, en: string, ru: string): string;
export {};
