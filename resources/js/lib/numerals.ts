/**
 * Locale-aware numerals.
 *
 * The app stores and computes numbers in canonical Western form (0-9 with a
 * `.` decimal) so the backend, calculations and validation always see plain
 * numbers. Only the *presentation* changes per language:
 *
 *   - `ar`  (Arabic)  -> Arabic-Indic digits ٠١٢٣٤٥٦٧٨٩
 *   - `ckb` (Kurdish) -> Arabic-Indic digits ٠١٢٣٤٥٦٧٨٩ (same shapes as Arabic)
 *   - `en`  (English) -> Western digits 0123456789
 *
 * `toWesternDigits` normalizes any localized digits (Arabic-Indic *and* the
 * extended/Persian range, in case a value is pasted from another keyboard)
 * back to the canonical form for storage.
 */

type NumberingSystem = 'arab' | 'latn';

// Which digit shapes each language renders. Kurdish shares Arabic's shapes.
const NUMBERING_SYSTEM: Record<string, NumberingSystem> = {
    ar: 'arab',
    ckb: 'arab',
    en: 'latn',
};

// Western 0-9 -> the glyphs for each numbering system.
const DIGIT_GLYPHS: Record<NumberingSystem, readonly string[]> = {
    latn: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
    arab: ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'],
};

function baseLang(lang: string): string {
    return (lang || 'ar').split('-')[0];
}

export function numberingSystemFor(lang: string): NumberingSystem {
    return NUMBERING_SYSTEM[baseLang(lang)] ?? 'latn';
}

// Every non-Western digit we might receive back to Western 0-9. Covers
// Arabic-Indic (U+0660–0669) and extended/Persian (U+06F0–06F9).
const WESTERN_DIGIT_MAP: Record<string, string> = {};

for (let i = 0; i < 10; i++) {
    WESTERN_DIGIT_MAP[String.fromCharCode(0x0660 + i)] = String(i);
    WESTERN_DIGIT_MAP[String.fromCharCode(0x06f0 + i)] = String(i);
}

/**
 * Normalize localized digits (and the Arabic decimal separator ٫) in a string
 * back to canonical Western form. Digits only — other characters pass through,
 * so it is safe on formatted strings and raw user input alike.
 */
export function toWesternDigits(input: string | number | null | undefined): string {
    return String(input ?? '')
        .replace(/[٠-٩۰-۹]/g, (d) => WESTERN_DIGIT_MAP[d] ?? d)
        .replace(/٫/g, '.'); // Arabic decimal separator -> "."
}

/**
 * Convert the Western digits inside `input` to the digit shapes of `lang`.
 * Non-digit characters (separators, letters, `-`) are left untouched.
 */
export function toLocalizedDigits(
    input: string | number | null | undefined,
    lang: string,
): string {
    const glyphs = DIGIT_GLYPHS[numberingSystemFor(lang)];

    if (glyphs === DIGIT_GLYPHS.latn) {
return String(input ?? '');
}

    return String(input ?? '').replace(/[0-9]/g, (d) => glyphs[Number(d)]);
}

/**
 * Format a number for display in `lang`: locale-appropriate grouping/decimal
 * separators plus the language's digit shapes. Accepts a value in any digit
 * form (it is normalized first).
 */
export function formatNumber(
    value: number | string | null | undefined,
    lang: string,
    options?: Intl.NumberFormatOptions,
): string {
    const num =
        typeof value === 'number' ? value : parseFloat(toWesternDigits(value));

    if (!Number.isFinite(num)) {
return '';
}

    const ns = numberingSystemFor(lang);
    const locale = ns === 'arab' ? 'ar' : 'en';

    return new Intl.NumberFormat(locale, {
        numberingSystem: ns,
        ...options,
    }).format(num);
}

/**
 * Sanitize raw text from a numeric field into a canonical Western string that
 * is safe to store and `parseFloat`. Keeps a single leading `-` and, when
 * `decimal` is true, a single `.`. Partial input like "12." is preserved so
 * the user can keep typing.
 */
export function sanitizeNumericInput(raw: string, decimal = true): string {
    let s = toWesternDigits(raw).replace(/[٬,،\s]/g, ''); // drop grouping/space
    s = s.replace(decimal ? /[^0-9.-]/g : /[^0-9-]/g, '');

    const negative = s.startsWith('-');
    s = s.replace(/-/g, '');

    if (decimal) {
        const firstDot = s.indexOf('.');

        if (firstDot !== -1) {
            s =
                s.slice(0, firstDot + 1) +
                s.slice(firstDot + 1).replace(/\./g, '');
        }
    }

    return (negative ? '-' : '') + s;
}
