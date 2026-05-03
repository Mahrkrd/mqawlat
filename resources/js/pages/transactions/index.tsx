import { Head, Link, router } from '@inertiajs/react';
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
import { Pagination } from '@/components/pagination';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { DateRangePicker } from '@/components/date-range-picker';
import {
    useAutoApplyFilters,
    useHasActiveFilterParams,
} from '@/hooks/use-auto-apply-filters';
import { formatDate } from '@/lib/date';
import { useState } from 'react';
import { Plus, Pencil, Trash2, Search, Download } from 'lucide-react';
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

function getTransactionTypeLabel(type?: TransactionType) {
    if (!type) {
        return '-';
    }

    if (type.operation === '+') {
        return 'إيداع';
    }

    if (type.operation === '-') {
        return 'سحب';
    }

    const normalizedName = type.name.trim().toLowerCase();

    if (['deposit', 'deposits'].includes(normalizedName)) {
        return 'إيداع';
    }

    if (['withdraw', 'withdrawal', 'withdrawals'].includes(normalizedName)) {
        return 'سحب';
    }

    return type.name;
}

export default function TransactionsIndex({
    transactions,
    customers,
    transactionTypes,
    currencies,
    filters,
}: Props) {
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
            <Head title="المعاملات" />
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">المعاملات</h1>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={handleExport}>
                            <Download className="ml-2 h-4 w-4" />
                            تصدير Excel
                        </Button>
                        <Button asChild>
                            <Link href="/transactions/create">
                                <Plus className="ml-2 h-4 w-4" />
                                إضافة معاملة
                            </Link>
                        </Button>
                    </div>
                </div>

                <form
                    onSubmit={handleSearch}
                    className="flex flex-wrap items-end gap-2"
                >
                    <Input
                        placeholder="بحث بالمرجع أو اسم العميل..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="max-w-xs"
                    />
                    <Select
                        value={typeId}
                        onValueChange={(v) => setTypeId(v === 'all' ? '' : v)}
                    >
                        <SelectTrigger className="w-40">
                            <SelectValue placeholder="النوع" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">الكل</SelectItem>
                            {transactionTypes.map((t) => (
                                <SelectItem key={t.id} value={String(t.id)}>
                                    {getTransactionTypeLabel(t)}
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
                        <SelectTrigger className="w-40">
                            <SelectValue placeholder="العملة" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">الكل</SelectItem>
                            {(currencies || []).map((c) => (
                                <SelectItem key={c.id} value={String(c.id)}>
                                    {c.name}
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
                        <SelectTrigger className="w-40">
                            <SelectValue placeholder="العميل" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">الكل</SelectItem>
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
                    {hasActiveFilters && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={clearFilters}
                        >
                            مسح الفلاتر
                        </Button>
                    )}
                </form>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>المرجع</TableHead>
                            <TableHead>العميل</TableHead>
                            <TableHead>المبلغ</TableHead>
                            <TableHead>العملة</TableHead>
                            <TableHead>النوع</TableHead>
                            <TableHead>التاريخ</TableHead>
                            <TableHead>الإجراءات</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {transactions.data.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={7}
                                    className="text-center text-muted-foreground"
                                >
                                    لا توجد معاملات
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
                                        {Number(txn.amount).toLocaleString()}
                                    </TableCell>
                                    <TableCell>
                                        {txn.currency?.name || '-'}
                                    </TableCell>
                                    <TableCell>
                                        {getTransactionTypeLabel(
                                            txn.transactionType ??
                                                transactionTypeMap.get(
                                                    txn.transaction_type_id,
                                                ),
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        {formatDate(txn.transaction_date)}
                                    </TableCell>
                                    <TableCell>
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
                    title="حذف المعاملة"
                    description="هل أنت متأكد من حذف هذه المعاملة؟ لا يمكن التراجع عن هذا الإجراء."
                />
            </div>
        </>
    );
}
