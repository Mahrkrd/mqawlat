import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import ar from '@/locales/ar.json';
import ckb from '@/locales/ckb.json';

export const SUPPORTED_LANGUAGES = ['ar', 'ckb'] as const;
export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[number];

i18n.use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            ar: { translation: ar },
            ckb: { translation: ckb },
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
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('lang', lang);
}

applyDirection(i18n.language || 'ar');
i18n.on('languageChanged', applyDirection);

export default i18n;
