import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
    formatNumber,
    toLocalizedDigits,
    toWesternDigits,
} from '@/lib/numerals';

/**
 * Language-aware number helpers. Because it reads the active language through
 * `useTranslation`, any component using it re-renders when the language changes
 * — so displayed numbers switch digit shapes live with the language.
 */
export function useNumerals() {
    const { i18n } = useTranslation();
    const lang = (i18n.language || 'ar').split('-')[0];

    return useMemo(
        () => ({
            lang,
            /** Format a number for display (grouping + localized digits). */
            fmt: (
                value: number | string | null | undefined,
                options?: Intl.NumberFormatOptions,
            ) => formatNumber(value, lang, options),
            /** Convert Western digits in a string to the current language. */
            toLocalized: (value: string | number | null | undefined) =>
                toLocalizedDigits(value, lang),
            /** Normalize any localized digits back to canonical Western form. */
            toWestern: toWesternDigits,
        }),
        [lang],
    );
}
