import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import ar from '@/locales/ar.json';
import ckb from '@/locales/ckb.json';
import en from '@/locales/en.json';

export const SUPPORTED_LANGUAGES = ['ar', 'ckb', 'en'] as const;
export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const RTL_LANGUAGES = ['ar', 'ckb'] as const;

export function isRtlLanguage(lang: string): boolean {
    return (RTL_LANGUAGES as readonly string[]).includes(lang);
}

export const LANGUAGE_STORAGE_KEY = 'app_language';

i18n.use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            ar: { translation: ar },
            ckb: { translation: ckb },
            en: { translation: en },
        },
        fallbackLng: 'ar',
        supportedLngs: SUPPORTED_LANGUAGES as unknown as string[],
        interpolation: { escapeValue: false },
        detection: {
            // `cookie` is listed first so the value the server used to render
            // the initial HTML (and SSR markup) is the same one the client
            // picks up on hydration — this prevents RTL/LTR mismatches.
            order: ['cookie', 'localStorage', 'htmlTag', 'navigator'],
            caches: ['localStorage', 'cookie'],
            lookupLocalStorage: LANGUAGE_STORAGE_KEY,
            lookupCookie: LANGUAGE_STORAGE_KEY,
            // Persist for a year and make the cookie readable on every path.
            cookieMinutes: 60 * 24 * 365,
            cookieOptions: { path: '/', sameSite: 'lax' },
        },
    });

export function applyDirection(lang: string) {
    if (typeof document === 'undefined') {
return;
}

    const normalized = lang.split('-')[0];
    document.documentElement.setAttribute(
        'dir',
        isRtlLanguage(normalized) ? 'rtl' : 'ltr',
    );
    document.documentElement.setAttribute('lang', normalized);
}

applyDirection(i18n.language || 'ar');
i18n.on('languageChanged', applyDirection);

export function translateFlashMessage(
    message: string,
    t: (key: string) => string,
): string {
    if (message.startsWith('flash.')) {
        const translated = t(message);

        return translated !== message ? translated : message;
    }

    return message;
}

export default i18n;
