import { usePage } from '@inertiajs/react';
import { useState } from 'react';
import i18n, {
    applyDirection,
    SUPPORTED_LANGUAGES
    
} from '@/lib/i18n';
import type {AppLanguage} from '@/lib/i18n';

/**
 * Aligns the i18n language with the locale the server used to render the page.
 *
 * The Laravel middleware shares `locale` (read from the `app_language` cookie)
 * on every Inertia response. Running this during render — for both the SSR pass
 * and the initial client hydration — guarantees the server-rendered markup and
 * the hydrated markup use the same language and text direction, which is what
 * keeps the sidebar side and RTL/LTR layout from flipping after load.
 *
 * The work is done inside a `useState` initializer so it happens synchronously
 * before any child (page) component reads its translations on first render.
 */
export function useSyncLocale() {
    const { locale } = usePage<{ locale?: string }>().props;

    useState(() => {
        if (
            locale &&
            (SUPPORTED_LANGUAGES as readonly string[]).includes(locale) &&
            i18n.language !== locale
        ) {
            void i18n.changeLanguage(locale as AppLanguage);
        }

        if (locale) {
            applyDirection(locale);
        }

        return null;
    });
}
