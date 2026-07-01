import { Head, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { StatCard } from '@/components/stat-card';
import { DateRangePicker } from '@/components/date-range-picker';
import {
    useAutoApplyFilters,
    useHasActiveFilterParams,
} from '@/hooks/use-auto-apply-filters';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useState } from 'react';

interface ReportData {
    totalInvoices: number;
    totalInvoiceValue: number;
    totalExpenses: number;
    totalDeposits: number;
    totalWithdrawals: number;
}

interface ReportProps {
    report: Record<string, ReportData>;
    filters: { from: string | null; to: string | null };
}

export default function Reports({ report, filters }: ReportProps) {
    const { t } = useTranslation();
    const [from, setFrom] = useState(filters.from || '');
    const [to, setTo] = useState(filters.to || '');
    const hasActiveFilters = useHasActiveFilterParams(['from', 'to']);

    useAutoApplyFilters('/reports', { from, to });

    function applyFilter() {
        router.get(
            '/reports',
            { from: from || undefined, to: to || undefined },
            { preserveState: true },
        );
    }

    function clearFilters() {
        router.get('/reports', {}, { preserveScroll: true, replace: true });
    }

    return (
        <>
            <Head title={t('reports.title')} />
            <div className="space-y-6">
                <div className="flex items-end justify-between gap-4">
                    <h1 className="text-2xl font-bold">{t('reports.title')}</h1>
                    <div className="flex items-end gap-2">
                        <DateRangePicker
                            from={from}
                            to={to}
                            onChange={(f, toDate) => {
                                setFrom(f);
                                setTo(toDate);
                            }}
                        />
                        <Button onClick={applyFilter}>{t('common.apply')}</Button>
                        {hasActiveFilters && (
                            <Button variant="outline" onClick={clearFilters}>
                                {t('common.clearFilters')}
                            </Button>
                        )}
                    </div>
                </div>

                {Object.entries(report).map(([currency, data]) => (
                    <Card key={currency}>
                        <CardHeader>
                            <CardTitle>
                                {t('reports.financialSummary')} - {currency}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
                                <StatCard
                                    title={t('reports.invoiceCount')}
                                    value={data.totalInvoices}
                                />
                                <StatCard
                                    title={t('reports.invoiceValue')}
                                    value={data.totalInvoiceValue.toLocaleString()}
                                />
                                <StatCard
                                    title={t('reports.totalExpenses')}
                                    value={data.totalExpenses.toLocaleString()}
                                />
                                <StatCard
                                    title={t('reports.totalDeposits')}
                                    value={data.totalDeposits.toLocaleString()}
                                />
                                <StatCard
                                    title={t('reports.totalWithdrawals')}
                                    value={data.totalWithdrawals.toLocaleString()}
                                />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </>
    );
}
