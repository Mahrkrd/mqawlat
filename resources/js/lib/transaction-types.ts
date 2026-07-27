import type { TFunction } from 'i18next';
import type { TransactionTypeValue } from '@/types/models';

/**
 * Transaction types are hard-coded in the backend (App\Enums\TransactionType),
 * so the value is always one of two known strings — no lookup table, and no
 * need to guess a label from a user-supplied name.
 */
export function getTransactionTypeLabel(
    type: TransactionTypeValue | '' | undefined | null,
    t: TFunction,
): string {
    if (type === 'deposit') {
        return t('transactions.deposit');
    }

    if (type === 'withdrawal') {
        return t('transactions.withdrawal');
    }

    return '-';
}
