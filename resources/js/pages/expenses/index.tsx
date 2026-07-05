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
import type {
    PaginatedData,
    Expense,
    ExpenseCategory,
    Currency,
} from '@/types/models';

interface Props {
    expenses: PaginatedData<Expense>;
    categories: ExpenseCategory[];
    customers: { id: number; name: string }[];
    currencies: Currency[];
    filters: {
        search?: string;
        category_id?: string;
        currency_id?: string;
        customer_id?: string;
        from?: string;
        to?: string;
    };
}

export default function ExpensesIndex({
    expenses,
    categories,
    customers,
    currencies,
    filters,
}: Props) {
    const { t } = useTranslation();
    const { fmt } = useNumerals();
    const { canWrite } = usePermissions();
    const [search, setSearch] = useState(filters.search || '');
    const [categoryId, setCategoryId] = useState(filters.category_id || '');
    const [currencyId, setCurrencyId] = useState(filters.currency_id || '');
    const [customerId, setCustomerId] = useState(filters.customer_id || '');
    const [from, setFrom] = useState(filters.from || '');
    const [to, setTo] = useState(filters.to || '');
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const hasActiveFilters = useHasActiveFilterParams([
        'search',
        'category_id',
        'currency_id',
        'customer_id',
        'from',
        'to',
    ]);

    useAutoApplyFilters('/expenses', {
        search,
        category_id: categoryId,
        currency_id: currencyId,
        customer_id: customerId,
        from,
        to,
    });

    function handleSearch(e: React.FormEvent) {
        e.preventDefault();
        router.get(
            '/expenses',
            {
                search: search || undefined,
                category_id: categoryId || undefined,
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
            router.delete(`/expenses/${deleteId}`, { preserveScroll: true });
            setDeleteId(null);
        }
    }

    function handleExport() {
        window.location.href = `/expenses/export?from=${from}&to=${to}`;
    }

    function clearFilters() {
        router.get('/expenses', {}, { preserveScroll: true, replace: true });
    }

    return (
        <>
            <Head title={t('expenses.title')} />
            <div className="space-y-4">
                <PageHeader
                    title={t('expenses.title')}
                    actions={
                        <>
                            <Button variant="outline" onClick={handleExport}>
                                <Download className="me-2 h-4 w-4" />
                                {t('common.exportExcel')}
                            </Button>
                            {canWrite && (
                                <Button asChild>
                                    <Link href="/expenses/create">
                                        <Plus className="me-2 h-4 w-4" />
                                        {t('expenses.add')}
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
                        placeholder={t('expenses.searchPlaceholder')}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full sm:max-w-xs"
                    />
                    <Select
                        value={categoryId}
                        onValueChange={(v) =>
                            setCategoryId(v === 'all' ? '' : v)
                        }
                    >
                        <SelectTrigger className="w-full sm:w-40">
                            <SelectValue placeholder={t('common.category')} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">{t('common.all')}</SelectItem>
                            {categories.map((c) => (
                                <SelectItem key={c.id} value={String(c.id)}>
                                    {c.name}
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
                            <TableHead>{t('expenses.id')}</TableHead>
                            <TableHead>{t('common.customer')}</TableHead>
                            <TableHead>{t('expenses.description')}</TableHead>
                            <TableHead>{t('common.category')}</TableHead>
                            <TableHead>{t('common.currency')}</TableHead>
                            <TableHead>{t('common.amount')}</TableHead>
                            <TableHead>{t('common.date')}</TableHead>
                            <TableHead>{t('common.image')}</TableHead>
                            <TableHead>{t('common.note')}</TableHead>
                            <TableHead>{t('common.actions')}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {expenses.data.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={10}
                                    className="text-center text-muted-foreground"
                                >
                                    {t('expenses.noExpenses')}
                                </TableCell>
                            </TableRow>
                        ) : (
                            expenses.data.map((expense) => (
                                <TableRow key={expense.id}>
                                    <TableCell className="font-medium">
                                        {expense.id}
                                    </TableCell>
                                    <TableCell>
                                        {expense.customer?.name || '-'}
                                    </TableCell>
                                    <TableCell>
                                        {expense.title || '-'}
                                    </TableCell>
                                    <TableCell>
                                        {expense.category?.name || '-'}
                                    </TableCell>
                                    <TableCell>
                                        {getCurrencyLabel(expense.currency, t)}
                                    </TableCell>
                                    <TableCell>
                                        {fmt(expense.amount)}
                                    </TableCell>
                                    <TableCell>{formatDate(expense.date)}</TableCell>
                                    <TableCell>
                                        {expense.photo ? (
                                            <a
                                                href={`/storage/${expense.photo}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <img
                                                    src={`/storage/${expense.photo}`}
                                                    alt={t('expenses.expensePhoto')}
                                                    className="h-10 w-10 rounded border object-cover"
                                                />
                                            </a>
                                        ) : (
                                            '-'
                                        )}
                                    </TableCell>
                                    <TableCell>{expense.note || '-'}</TableCell>
                                    <TableCell>
                                        {canWrite && (
                                            <div className="flex gap-1">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    asChild
                                                >
                                                    <Link
                                                        href={`/expenses/${expense.id}/edit`}
                                                    >
                                                        <Pencil className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() =>
                                                        setDeleteId(expense.id)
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

                <Pagination links={expenses.links} />

                <ConfirmDialog
                    open={deleteId !== null}
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteId(null)}
                    title={t('expenses.delete')}
                    description={t('expenses.deleteConfirm')}
                />
            </div>
        </>
    );
}
