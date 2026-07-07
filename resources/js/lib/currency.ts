import type { TFunction } from 'i18next';
import type { Currency } from '@/types/models';

/** Localized label for a currency name string (e.g. "dollar" -> "US Dollar"). */
export function getCurrencyLabelByName(
    name: string | undefined,
    t: TFunction,
): string {
    if (!name) {
        return '-';
    }

    const normalizedName = name.trim().toLowerCase();

    if (['dollar', 'dollars', 'usd', '$'].includes(normalizedName)) {
        return t('currencies.usd');
    }

    if (['dinar', 'dinars', 'iqd'].includes(normalizedName)) {
        return t('currencies.iqd');
    }

    return name;
}

export function getCurrencyLabel(
    currency: Pick<Currency, 'name'> | undefined | null,
    t: TFunction,
): string {
    return getCurrencyLabelByName(currency?.name, t);
}
