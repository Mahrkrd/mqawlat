import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { StatusBadge } from '@/components/status-badge';
import { formatDate } from '@/lib/date';
import { ArrowRight, Pencil, Printer, Eye, EyeOff } from 'lucide-react';
import type { Invoice } from '@/types/models';

const FEE_KEYS = [
    'fee_customs',
    'fee_export_price',
    'fee_declaration',
    'fee_worker',
    'fee_sgs',
    'fee_discovery',
    'fee_name_change',
    'fee_discovery_tasreha',
    'fee_other',
    'fee_customs_penalty',
    'fee_dp',
] as const;

export default function InvoiceShow({ invoice }: { invoice: Invoice }) {
    const { t, i18n } = useTranslation();
    const [showAll, setShowAll] = useState(false);
    const printUrl = `/invoices/${invoice.id}/print?lang=${i18n.language || 'ar'}`;

    const rows = FEE_KEYS.map((key) => ({
        key,
        label: t(`invoice.fees.${key}`),
        amount: Number((invoice as unknown as Record<string, unknown>)[key] || 0),
    }));
    const visibleRows = showAll ? rows : rows.filter((r) => r.amount > 0);
    const subtotal = rows.reduce((s, r) => s + r.amount, 0);
    const currencyName = invoice.currency?.name ?? '';

    return (
        <>
            <Head title={`${t('invoice.title')} ${invoice.ref}`} />
            <div className="mx-auto max-w-5xl space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <Button variant="ghost" size="icon" asChild>
                            <Link href="/invoices">
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <div className="text-xs text-muted-foreground">
                                {t('invoice.title')}
                            </div>
                            <h1 className="text-2xl font-bold tracking-tight">
                                {invoice.ref}
                            </h1>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button asChild>
                            <a
                                href={printUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Printer className="ml-2 h-4 w-4" />
                                {t('invoice.downloadPdf')}
                            </a>
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href={`/invoices/${invoice.id}/edit`}>
                                <Pencil className="ml-2 h-4 w-4" />
                                {t('common.edit')}
                            </Link>
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <Card className="md:col-span-2">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base">
                                {t('invoice.customerInfo')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <Row
                                label={t('common.customer')}
                                value={invoice.customer?.name}
                            />
                            <Row
                                label={t('common.phone')}
                                value={invoice.customer?.phone}
                            />
                            <Row
                                label={t('common.address')}
                                value={invoice.customer?.address}
                            />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base">
                                {t('invoice.invoiceInfo')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                            <Row
                                label={t('common.date')}
                                value={formatDate(invoice.date)}
                            />
                            <Row
                                label={t('common.currency')}
                                value={currencyName}
                            />
                            <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">
                                    {t('invoice.paymentStatus')}
                                </span>
                                <StatusBadge status={invoice.payment_status} />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base">
                            {t('invoice.shipmentDetails')}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-3 text-sm md:grid-cols-2 lg:grid-cols-3">
                        <Row
                            label={t('invoice.companyRep')}
                            value={invoice.company_rep}
                        />
                        <Row
                            label={t('invoice.driverName')}
                            value={invoice.driver_name}
                        />
                        <Row
                            label={t('invoice.carPlate')}
                            value={invoice.car_plate}
                        />
                        <Row
                            label={t('invoice.manifestNumber')}
                            value={invoice.manifest_number}
                        />
                        <Row
                            label={t('invoice.productType')}
                            value={invoice.product_type}
                        />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <CardTitle className="text-base">
                            {t('invoice.feeDetails')}
                        </CardTitle>
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowAll((v) => !v)}
                        >
                            {showAll ? (
                                <EyeOff className="ml-2 h-4 w-4" />
                            ) : (
                                <Eye className="ml-2 h-4 w-4" />
                            )}
                            {showAll
                                ? t('invoice.showNonZero')
                                : t('invoice.showAll')}
                        </Button>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-12">#</TableHead>
                                    <TableHead>{t('common.title')}</TableHead>
                                    <TableHead className="text-end">
                                        {t('common.amount')}
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {visibleRows.map((row, i) => (
                                    <TableRow key={row.key}>
                                        <TableCell>{i + 1}</TableCell>
                                        <TableCell>{row.label}</TableCell>
                                        <TableCell className="text-end font-mono">
                                            {row.amount.toLocaleString()}
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {visibleRows.length === 0 && (
                                    <TableRow>
                                        <TableCell
                                            colSpan={3}
                                            className="text-center text-muted-foreground"
                                        >
                                            {t('common.noData')}
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                        <Separator className="my-4" />
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between text-muted-foreground">
                                <span>{t('common.subtotal')}</span>
                                <span className="font-mono">
                                    {subtotal.toLocaleString()} {currencyName}
                                </span>
                            </div>
                            <div className="flex items-end justify-between border-t pt-3">
                                <span className="text-base font-semibold">
                                    {t('invoice.totalAmount')}
                                </span>
                                <span className="font-mono text-2xl font-bold">
                                    {Number(
                                        invoice.total_price,
                                    ).toLocaleString()}{' '}
                                    <span className="text-sm font-normal text-muted-foreground">
                                        {currencyName}
                                    </span>
                                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

function Row({ label, value }: { label: string; value?: string | null }) {
    return (
        <div className="flex items-start justify-between gap-3">
            <span className="text-muted-foreground">{label}</span>
            <span className="text-end font-medium">{value || '-'}</span>
        </div>
    );
}
