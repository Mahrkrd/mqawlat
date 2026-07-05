import { Head, Link, router } from '@inertiajs/react';
import { Plus, Eye, Pencil, Trash2, Printer, Search } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { PageHeader } from '@/components/page-header';
import { Pagination } from '@/components/pagination';
import { StatusBadge } from '@/components/status-badge';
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
import type { PaginatedData, Invoice } from '@/types/models';

interface Props {
    invoices: PaginatedData<Invoice>;
    filters: { search?: string; status?: string };
}

export default function InvoicesIndex({ invoices, filters }: Props) {
    const { t } = useTranslation();
    const { fmt } = useNumerals();
    const { canWrite } = usePermissions();
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || '');
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const hasActiveFilters = useHasActiveFilterParams(['search', 'status']);

    useAutoApplyFilters('/invoices', { search, status });

    function handleSearch(e: React.FormEvent) {
        e.preventDefault();
        router.get(
            '/invoices',
            { search: search || undefined, status: status || undefined },
            { preserveState: true },
        );
    }

    function handleDelete() {
        if (deleteId) {
            router.delete(`/invoices/${deleteId}`, { preserveScroll: true });
            setDeleteId(null);
        }
    }

    function clearFilters() {
        router.get('/invoices', {}, { preserveScroll: true, replace: true });
    }

    return (
        <>
            <Head title={t('invoices.title')} />
            <div className="space-y-4">
                <PageHeader
                    title={t('invoices.title')}
                    actions={
                        canWrite ? (
                            <Button asChild>
                                <Link href="/invoices/create">
                                    <Plus className="me-2 h-4 w-4" />
                                    {t('invoices.add')}
                                </Link>
                            </Button>
                        ) : undefined
                    }
                />

                <form
                    onSubmit={handleSearch}
                    className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center"
                >
                    <Input
                        placeholder={t('invoices.searchPlaceholder')}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full sm:max-w-sm"
                    />
                    <Select
                        value={status}
                        onValueChange={(v) => {
                            setStatus(v === 'all' ? '' : v);
                        }}
                    >
                        <SelectTrigger className="w-full sm:w-40">
                            <SelectValue placeholder={t('common.status')} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">{t('common.all')}</SelectItem>
                            <SelectItem value="paid">{t('invoice.paid')}</SelectItem>
                            <SelectItem value="unpaid">{t('invoice.unpaid')}</SelectItem>
                        </SelectContent>
                    </Select>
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
                            <TableHead>{t('common.date')}</TableHead>
                            <TableHead>{t('common.customer')}</TableHead>
                            <TableHead>{t('common.total')}</TableHead>
                            <TableHead>{t('common.currency')}</TableHead>
                            <TableHead>{t('common.status')}</TableHead>
                            <TableHead>{t('common.actions')}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {invoices.data.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={7}
                                    className="text-center text-muted-foreground"
                                >
                                    {t('invoices.noInvoices')}
                                </TableCell>
                            </TableRow>
                        ) : (
                            invoices.data.map((inv) => (
                                <TableRow key={inv.id}>
                                    <TableCell className="font-medium">
                                        {inv.ref}
                                    </TableCell>
                                    <TableCell>{formatDate(inv.date)}</TableCell>
                                    <TableCell>
                                        {inv.customer?.name || '-'}
                                    </TableCell>
                                    <TableCell>
                                        {fmt(inv.total_price)}
                                    </TableCell>
                                    <TableCell>
                                        {getCurrencyLabel(inv.currency, t)}
                                    </TableCell>
                                    <TableCell>
                                        <StatusBadge
                                            status={inv.payment_status}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex gap-1">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                asChild
                                            >
                                                <Link
                                                    href={`/invoices/${inv.id}`}
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                            {canWrite && (
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    asChild
                                                >
                                                    <Link
                                                        href={`/invoices/${inv.id}/edit`}
                                                    >
                                                        <Pencil className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                            )}
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                asChild
                                            >
                                                <a
                                                    href={`/invoices/${inv.id}/print`}
                                                    target="_blank"
                                                >
                                                    <Printer className="h-4 w-4" />
                                                </a>
                                            </Button>
                                            {canWrite && (
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() =>
                                                        setDeleteId(inv.id)
                                                    }
                                                >
                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                </Button>
                                            )}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
                <Pagination links={invoices.links} />

                <ConfirmDialog
                    open={deleteId !== null}
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteId(null)}
                    title={t('invoices.delete')}
                    description={t('invoices.deleteConfirm')}
                />
            </div>
        </>
    );
}
