import { Head, Link, router } from '@inertiajs/react';
import { Plus, Eye, Pencil, Trash2, Search } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { PageHeader } from '@/components/page-header';
import { Pagination } from '@/components/pagination';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
import type { Customer } from '@/types/auth';
import type { PaginatedData } from '@/types/models';

type CustomerWithBalances = Customer & {
    balances?: Record<string, number>;
};

interface Props {
    customers: PaginatedData<CustomerWithBalances>;
    filters: { search?: string };
}

export default function CustomersIndex({ customers, filters }: Props) {
    const { t } = useTranslation();
    const { fmt } = useNumerals();
    const { canWrite } = usePermissions();
    const [search, setSearch] = useState(filters.search || '');
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const hasActiveFilters = useHasActiveFilterParams(['search']);

    useAutoApplyFilters('/customers', { search });

    function handleSearch(e: React.FormEvent) {
        e.preventDefault();
        router.get(
            '/customers',
            { search: search || undefined },
            { preserveState: true },
        );
    }

    function handleDelete() {
        if (deleteId) {
            router.delete(`/customers/${deleteId}`, { preserveScroll: true });
            setDeleteId(null);
        }
    }

    function clearFilters() {
        router.get('/customers', {}, { preserveScroll: true, replace: true });
    }

    return (
        <>
            <Head title={t('customers.title')} />
            <div className="space-y-4">
                <PageHeader
                    title={t('customers.title')}
                    actions={
                        canWrite ? (
                            <Button asChild>
                                <Link href="/customers/create">
                                    <Plus className="me-2 h-4 w-4" />
                                    {t('customers.add')}
                                </Link>
                            </Button>
                        ) : undefined
                    }
                />

                <form
                    onSubmit={handleSearch}
                    className="flex flex-col gap-2 sm:flex-row sm:items-center"
                >
                    <Input
                        placeholder={t('customers.searchPlaceholder')}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full sm:max-w-sm"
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
                            <TableHead>{t('common.name')}</TableHead>
                            <TableHead>{t('common.phone')}</TableHead>
                            <TableHead>{t('common.representative')}</TableHead>
                            <TableHead>{t('common.balance')}</TableHead>
                            <TableHead>{t('common.actions')}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {customers.data.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={5}
                                    className="text-center text-muted-foreground"
                                >
                                    {t('common.noData')}
                                </TableCell>
                            </TableRow>
                        ) : (
                            customers.data.map((customer) => (
                                <TableRow key={customer.id}>
                                    <TableCell className="font-medium">
                                        {customer.name}
                                    </TableCell>
                                    <TableCell>
                                        {customer.phone || '-'}
                                    </TableCell>
                                    <TableCell>{customer.rep || '-'}</TableCell>
                                    <TableCell>
                                        {customer.balances &&
                                        Object.keys(customer.balances).length >
                                            0 ? (
                                            <div className="space-y-0.5">
                                                {Object.entries(
                                                    customer.balances,
                                                ).map(([currency, value]) => (
                                                    <div
                                                        key={currency}
                                                        className="flex gap-2 whitespace-nowrap tabular-nums"
                                                    >
                                                        <span className="text-muted-foreground">
                                                            {currency}
                                                        </span>
                                                        <span
                                                            className={
                                                                value < 0
                                                                    ? 'text-red-600'
                                                                    : 'text-green-600'
                                                            }
                                                        >
                                                            {fmt(Math.abs(value))}
                                                            {value < 0
                                                                ? ` (${t('customers.debt')})`
                                                                : ''}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            '-'
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex gap-1">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                asChild
                                            >
                                                <Link
                                                    href={`/customers/${customer.id}`}
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                            {canWrite && (
                                                <>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        asChild
                                                    >
                                                        <Link
                                                            href={`/customers/${customer.id}/edit`}
                                                        >
                                                            <Pencil className="h-4 w-4" />
                                                        </Link>
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() =>
                                                            setDeleteId(
                                                                customer.id,
                                                            )
                                                        }
                                                    >
                                                        <Trash2 className="h-4 w-4 text-destructive" />
                                                    </Button>
                                                </>
                                            )}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>

                <Pagination links={customers.links} />

                <ConfirmDialog
                    open={deleteId !== null}
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteId(null)}
                    title={t('customers.delete')}
                    description={t('customers.deleteConfirm')}
                />
            </div>
        </>
    );
}
