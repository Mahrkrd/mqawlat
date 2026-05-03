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
            <Head title="المصروفات" />
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">المصروفات</h1>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={handleExport}>
                            <Download className="ml-2 h-4 w-4" />
                            تصدير Excel
                        </Button>
                        <Button asChild>
                            <Link href="/expenses/create">
                                <Plus className="ml-2 h-4 w-4" />
                                إضافة مصروف
                            </Link>
                        </Button>
                    </div>
                </div>

                <form
                    onSubmit={handleSearch}
                    className="flex flex-wrap items-end gap-2"
                >
                    <Input
                        placeholder="بحث بالوصف..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="max-w-xs"
                    />
                    <Select
                        value={categoryId}
                        onValueChange={(v) =>
                            setCategoryId(v === 'all' ? '' : v)
                        }
                    >
                        <SelectTrigger className="w-40">
                            <SelectValue placeholder="الفئة" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">الكل</SelectItem>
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
                            <TableHead>المعرف</TableHead>
                            <TableHead>العميل</TableHead>
                            <TableHead>الوصف</TableHead>
                            <TableHead>الفئة</TableHead>
                            <TableHead>العملة</TableHead>
                            <TableHead>المبلغ</TableHead>
                            <TableHead>التاريخ</TableHead>
                            <TableHead>الصورة</TableHead>
                            <TableHead>ملاحظة</TableHead>
                            <TableHead>الإجراءات</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {expenses.data.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={10}
                                    className="text-center text-muted-foreground"
                                >
                                    لا توجد مصروفات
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
                                        {expense.currency?.name || '-'}
                                    </TableCell>
                                    <TableCell>
                                        {Number(
                                            expense.amount,
                                        ).toLocaleString()}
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
                                                    alt="صورة المصروف"
                                                    className="h-10 w-10 rounded border object-cover"
                                                />
                                            </a>
                                        ) : (
                                            '-'
                                        )}
                                    </TableCell>
                                    <TableCell>{expense.note || '-'}</TableCell>
                                    <TableCell>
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
                    title="حذف المصروف"
                    description="هل أنت متأكد من حذف هذا المصروف؟ لا يمكن التراجع عن هذا الإجراء."
                />
            </div>
        </>
    );
}
