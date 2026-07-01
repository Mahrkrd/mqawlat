import type { TFunction } from 'i18next';
import type { TransactionType } from '@/types/models';

export function getTransactionTypeLabel(
    type: TransactionType | undefined,
    t: TFunction,
): string {
    if (!type) {
        return '-';
    }

    if (type.operation === '+') {
        return t('transactions.deposit');
    }

    if (type.operation === '-') {
        return t('transactions.withdrawal');
    }

    const normalizedName = type.name.trim().toLowerCase();

    if (['deposit', 'deposits'].includes(normalizedName)) {
        return t('transactions.deposit');
    }

    if (['withdraw', 'withdrawal', 'withdrawals'].includes(normalizedName)) {
        return t('transactions.withdrawal');
    }

    return type.name;
}
