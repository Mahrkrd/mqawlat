import { Head, router } from '@inertiajs/react';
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
            <Head title="التقارير" />
            <div className="space-y-6">
                <div className="flex items-end justify-between gap-4">
                    <h1 className="text-2xl font-bold">التقارير</h1>
                    <div className="flex items-end gap-2">
                        <DateRangePicker
                            from={from}
                            to={to}
                            onChange={(f, t) => {
                                setFrom(f);
                                setTo(t);
                            }}
                        />
                        <Button onClick={applyFilter}>تطبيق</Button>
                        {hasActiveFilters && (
                            <Button variant="outline" onClick={clearFilters}>
                                مسح الفلاتر
                            </Button>
                        )}
                    </div>
                </div>

                {Object.entries(report).map(([currency, data]) => (
                    <Card key={currency}>
                        <CardHeader>
                            <CardTitle>الملخص المالي - {currency}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
                                <StatCard
                                    title="عدد الفواتير"
                                    value={data.totalInvoices}
                                />
                                <StatCard
                                    title="قيمة الفواتير"
                                    value={data.totalInvoiceValue.toLocaleString()}
                                />
                                <StatCard
                                    title="المصاريف"
                                    value={data.totalExpenses.toLocaleString()}
                                />
                                <StatCard
                                    title="الإيداعات"
                                    value={data.totalDeposits.toLocaleString()}
                                />
                                <StatCard
                                    title="السحوبات"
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
