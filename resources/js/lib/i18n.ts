import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import ar from '@/locales/ar.json';
import ckb from '@/locales/ckb.json';
import en from '@/locales/en.json';

export const SUPPORTED_LANGUAGES = ['ar', 'ckb', 'en'] as const;
export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const RTL_LANGUAGES = ['ar', 'ckb'] as const;

export function isRtlLanguage(lang: string): boolean {
    return (RTL_LANGUAGES as readonly string[]).includes(lang);
}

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
            order: ['localStorage', 'htmlTag', 'navigator'],
            caches: ['localStorage'],
            lookupLocalStorage: 'app_language',
        },
    });

function applyDirection(lang: string) {
    if (typeof document === 'undefined') return;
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
