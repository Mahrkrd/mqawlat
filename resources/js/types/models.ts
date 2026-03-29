export type Currency = {
    id: number;
    name: string;
    rate: number;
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
    note: string | null;
    photo: string | null;
    client_id: number;
    currency_id: number;
    customer_id: number | null;
    category?: ExpenseCategory;
    currency?: Currency;
    customer?: import('./auth').Customer;
    created_at: string;
};

export type Invoice = {
    id: number;
    client_id: number;
    customer_id: number | null;
    ref: string;
    date: string | null;
    company_rep: string | null;
    driver_name: string | null;
    car_plate: string | null;
    manifest_number: string | null;
    product_type: string | null;
    fee_customs: number;
    fee_export_price: number;
    fee_declaration: number;
    fee_worker: number;
    fee_sgs: number;
    fee_discovery: number;
    fee_name_change: number;
    fee_discovery_tasreha: number;
    fee_other: number;
    fee_customs_penalty: number;
    fee_dp: number;
    total_price: number;
    currency_id: number | null;
    payment_status: 'paid' | 'unpaid';
    customer?: import('./auth').Customer;
    currency?: Currency;
    created_at: string;
};

export type TransactionType = {
    id: number;
    name: string;
    operation: '+' | '-';
};

export type Transaction = {
    id: number;
    ref: string;
    client_id: number;
    customer_id: number | null;
    invoice_id: number | null;
    transaction_date: string | null;
    transaction_type_id: number;
    currency_id: number;
    amount: number;
    transactionType?: TransactionType;
    currency?: Currency;
    customer?: import('./auth').Customer;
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
