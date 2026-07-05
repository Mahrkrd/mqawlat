import { Head, Link, router } from '@inertiajs/react';
import { Plus, Pencil, Trash2, Search, Download } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { DateRangePicker } from '@/components/date-range-picker';
import { PageHeader } from '@/components/page-header';
import { Pagination } from '@/components/pagination';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    useAutoApplyFilters,
    useHasActiveFilterParams,
} from '@/hooks/use-auto-apply-filters';
import { useNumerals } from '@/hooks/use-numerals';
import { usePermissions } from '@/hooks/use-permissions';
import { getCurrencyLabel } from '@/lib/currency';
import { formatDate } from '@/lib/date';
import { getTransactionTypeLabel } from '@/lib/transaction-types';
import type {
    PaginatedData,
    Transaction,
    TransactionType,
    Currency,
} from '@/types/models';

interface Props {
    transactions: PaginatedData<Transaction>;
    customers: { id: number; name: string }[];
    transactionTypes: TransactionType[];
    currencies: Currency[];
    filters: {
        search?: string;
        type_id?: string;
        currency_id?: string;
        customer_id?: string;
        from?: string;
        to?: string;
    };
}

export default function TransactionsIndex({
    transactions,
    customers,
    transactionTypes,
    currencies,
    filters,
}: Props) {
    const { t } = useTranslation();
    const { fmt } = useNumerals();
    const { canWrite } = usePermissions();
    const [search, setSearch] = useState(filters.search || '');
    const [typeId, setTypeId] = useState(filters.type_id || '');
    const [currencyId, setCurrencyId] = useState(filters.currency_id || '');
    const [customerId, setCustomerId] = useState(filters.customer_id || '');
    const [from, setFrom] = useState(filters.from || '');
    const [to, setTo] = useState(filters.to || '');
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const hasActiveFilters = useHasActiveFilterParams([
        'search',
        'type_id',
        'currency_id',
        'customer_id',
        'from',
        'to',
    ]);
    const transactionTypeMap = new Map(
        transactionTypes.map((type) => [type.id, type]),
    );

    useAutoApplyFilters('/transactions', {
        search,
        type_id: typeId,
        currency_id: currencyId,
        customer_id: customerId,
        from,
        to,
    });

    function handleSearch(e: React.FormEvent) {
        e.preventDefault();
        router.get(
            '/transactions',
            {
                search: search || undefined,
                type_id: typeId || undefined,
                currency_id: currencyId || undefined,
                customer_id: customerId || undefined,
                from: from || undefined,
                to: to || undefined,
            },
            { preserveState: true },
        );
    }

    function handleDelete() {
        if (deleteId) {
            router.delete(`/transactions/${deleteId}`, {
                preserveScroll: true,
            });
            setDeleteId(null);
        }
    }

    function handleExport() {
        window.location.href = `/transactions/export?from=${from}&to=${to}`;
    }

    function clearFilters() {
        router.get('/transactions', {}, { preserveScroll: true, replace: true });
    }

    return (
        <>
            <Head title={t('transactions.title')} />
            <div className="space-y-4">
                <PageHeader
                    title={t('transactions.title')}
                    actions={
                        <>
                            <Button variant="outline" onClick={handleExport}>
                                <Download className="me-2 h-4 w-4" />
                                {t('common.exportExcel')}
                            </Button>
                            {canWrite && (
                                <Button asChild>
                                    <Link href="/transactions/create">
                                        <Plus className="me-2 h-4 w-4" />
                                        {t('transactions.add')}
                                    </Link>
                                </Button>
                            )}
                        </>
                    }
                />

                <form
                    onSubmit={handleSearch}
                    className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-end"
                >
                    <Input
                        placeholder={t('transactions.searchPlaceholder')}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full sm:max-w-xs"
                    />
                    <Select
                        value={typeId}
                        onValueChange={(v) => setTypeId(v === 'all' ? '' : v)}
                    >
                        <SelectTrigger className="w-full sm:w-40">
                            <SelectValue placeholder={t('common.type')} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">{t('common.all')}</SelectItem>
                            {transactionTypes.map((type) => (
                                <SelectItem key={type.id} value={String(type.id)}>
                                    {getTransactionTypeLabel(type, t)}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Select
                        value={currencyId}
                        onValueChange={(v) =>
                            setCurrencyId(v === 'all' ? '' : v)
                        }
                    >
                        <SelectTrigger className="w-full sm:w-40">
                            <SelectValue placeholder={t('common.currency')} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">{t('common.all')}</SelectItem>
                            {(currencies || []).map((c) => (
                                <SelectItem key={c.id} value={String(c.id)}>
                                    {getCurrencyLabel(c, t)}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Select
                        value={customerId}
                        onValueChange={(v) =>
                            setCustomerId(v === 'all' ? '' : v)
                        }
                    >
                        <SelectTrigger className="w-full sm:w-40">
                            <SelectValue placeholder={t('common.customer')} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">{t('common.all')}</SelectItem>
                            {customers.map((c) => (
                                <SelectItem key={c.id} value={String(c.id)}>
                                    {c.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <DateRangePicker
                        from={from}
                        to={to}
                        onChange={(f, t) => {
                            setFrom(f);
                            setTo(t);
                        }}
                    />
                    <Button type="submit" variant="outline">
                        <Search className="h-4 w-4" />
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={clearFilters}
                        disabled={!hasActiveFilters}
                    >
                        {t('common.clearFilters')}
                    </Button>
                </form>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>{t('common.reference')}</TableHead>
                            <TableHead>{t('common.customer')}</TableHead>
                            <TableHead>{t('common.amount')}</TableHead>
                            <TableHead>{t('common.currency')}</TableHead>
                            <TableHead>{t('common.type')}</TableHead>
                            <TableHead>{t('common.date')}</TableHead>
                            <TableHead>{t('common.actions')}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {transactions.data.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={7}
                                    className="text-center text-muted-foreground"
                                >
                                    {t('transactions.noTransactions')}
                                </TableCell>
                            </TableRow>
                        ) : (
                            transactions.data.map((txn) => (
                                <TableRow key={txn.id}>
                                    <TableCell className="font-medium">
                                        {txn.ref}
                                    </TableCell>
                                    <TableCell>
                                        {txn.customer?.name || '-'}
                                    </TableCell>
                                    <TableCell>
                                        {fmt(txn.amount)}
                                    </TableCell>
                                    <TableCell>
                                        {getCurrencyLabel(txn.currency, t)}
                                    </TableCell>
                                    <TableCell>
                                        {getTransactionTypeLabel(
                                            txn.transactionType ??
                                                transactionTypeMap.get(
                                                    txn.transaction_type_id,
                                                ),
                                            t,
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        {formatDate(txn.transaction_date)}
                                    </TableCell>
                                    <TableCell>
                                        {canWrite && (
                                            <div className="flex gap-1">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    asChild
                                                >
                                                    <Link
                                                        href={`/transactions/${txn.id}/edit`}
                                                    >
                                                        <Pencil className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() =>
                                                        setDeleteId(txn.id)
                                                    }
                                                >
                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                </Button>
                                            </div>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>

                <Pagination links={transactions.links} />

                <ConfirmDialog
                    open={deleteId !== null}
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteId(null)}
                    title={t('transactions.delete')}
                    description={t('transactions.deleteConfirm')}
                />
            </div>
        </>
    );
}
