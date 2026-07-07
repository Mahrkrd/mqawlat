import type { TFunction } from 'i18next';
import type { Currency } from '@/types/models';

<<<<<<< HEAD
/** Localized label for a currency name string (e.g. "dollar" -> "US Dollar"). */
export function getCurrencyLabelByName(
    name: string | undefined,
=======
export function getCurrencyLabel(
    currency: Pick<Currency, 'name'> | undefined | null,
>>>>>>> a9fd9ad4fb5ca635f04f854c690c32e9cea5d3b1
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
    currency: Currency | undefined,
    t: TFunction,
): string {
    return getCurrencyLabelByName(currency?.name, t);
}
