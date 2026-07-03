import type { TFunction } from 'i18next';
import type { Currency } from '@/types/models';

export function getCurrencyLabel(
    currency: Currency | undefined,
    t: TFunction,
): string {
    if (!currency) {
        return '-';
    }

    const normalizedName = currency.name.trim().toLowerCase();

    if (['dollar', 'dollars', 'usd', '$'].includes(normalizedName)) {
        return t('currencies.usd');
    }

    if (['dinar', 'dinars', 'iqd'].includes(normalizedName)) {
        return t('currencies.iqd');
    }

    return currency.name;
}
