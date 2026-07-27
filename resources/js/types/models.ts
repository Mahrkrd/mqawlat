import type { Customer } from './auth';

export type Currency = {
    id: number;
    name: string;
    rate: number;
    /** USD and IQD are fixed by the system: rate is editable, name is not, and they cannot be deleted. */
    is_system?: boolean;
};

export type ExpenseCategory = {
    id: number;
    name: string;
    client_id: number;
};

export type Expense = {
    id: number;
    title: string | null;
    category_id: number;
    amount: number;
    date: string | null;
    photo: string | null;
    client_id: number;
    currency_id: number;
    customer_id: number | null;
    category?: ExpenseCategory;
    currency?: Currency;
    customer?: Customer;
    created_at: string;
};

/**
 * Hard-coded in the backend (App\Enums\TransactionType) — there is no database
 * table, so these two values are the only ones that can ever exist.
 */
export type TransactionTypeValue = 'deposit' | 'withdrawal';

/** One selectable type, as sent by TransactionType::options(). */
export type TransactionTypeOption = {
    value: TransactionTypeValue;
    operation: '+' | '-';
    label_key: string;
};

export type Transaction = {
    id: number;
    ref: string;
    client_id: number;
    customer_id: number | null;
    transaction_date: string | null;
    type: TransactionTypeValue;
    currency_id: number;
    amount: number;
    currency?: Currency;
    customer?: Customer;
    created_at: string;
};

export type PaginatedData<T> = {
    data: T[];
    links: { url: string | null; label: string; active: boolean }[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
};
