import { Head, router } from '@inertiajs/react';
import { StatCard } from '@/components/stat-card';
import { DateRangePicker } from '@/components/date-range-picker';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    DollarSign,
    Receipt,
    TrendingDown,
    TrendingUp,
    FileText,
    CheckCircle,
    XCircle,
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from 'recharts';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';

interface DashboardProps {
    stats: Record<
        string,
        { expenses: number; deposits: number; withdrawals: number }
    >;
    totalInvoices: number;
    paidInvoices: number;
    unpaidInvoices: number;
    filters: { from: string | null; to: string | null };
}

export default function Dashboard({
    stats,
    totalInvoices,
    paidInvoices,
    unpaidInvoices,
    filters,
}: DashboardProps) {
    const { flash } = usePage<{ flash: { success?: string; error?: string } }>()
        .props;
    const [from, setFrom] = useState(filters.from || '');
    const [to, setTo] = useState(filters.to || '');

    useEffect(() => {
        if (flash?.success) toast.success(flash.success);
        if (flash?.error) toast.error(flash.error);
    }, [flash]);

    function applyFilter() {
        router.get(
            '/',
            { from: from || undefined, to: to || undefined },
            { preserveState: true },
        );
    }

    const chartData = Object.entries(stats).map(([currency, data]) => ({
        name: currency,
        المصاريف: data.expenses,
        الإيداعات: data.deposits,
        السحوبات: data.withdrawals,
    }));

    return (
        <>
            <Head title="لوحة التحكم" />
            <div className="space-y-6">
                <div className="flex items-end justify-between gap-4">
                    <h1 className="text-2xl font-bold">لوحة التحكم</h1>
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
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <StatCard
                        title="إجمالي الفواتير"
                        value={totalInvoices}
                        icon={FileText}
                    />
                    <StatCard
                        title="الفواتير المدفوعة"
                        value={paidInvoices}
                        icon={CheckCircle}
                    />
                    <StatCard
                        title="الفواتير غير المدفوعة"
                        value={unpaidInvoices}
                        icon={XCircle}
                    />
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {Object.entries(stats).map(([currency, data]) => (
                        <div key={currency} className="space-y-4">
                            <StatCard
                                title={`المصاريف (${currency})`}
                                value={data.expenses.toLocaleString()}
                                icon={Receipt}
                            />
                            <StatCard
                                title={`الإيداعات (${currency})`}
                                value={data.deposits.toLocaleString()}
                                icon={TrendingUp}
                            />
                            <StatCard
                                title={`السحوبات (${currency})`}
                                value={data.withdrawals.toLocaleString()}
                                icon={TrendingDown}
                            />
                        </div>
                    ))}
                </div>

                {chartData.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>الملخص المالي</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={350}>
                                <BarChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="المصاريف" fill="#ef4444" />
                                    <Bar dataKey="الإيداعات" fill="#22c55e" />
                                    <Bar dataKey="السحوبات" fill="#f59e0b" />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                )}
            </div>
            <Toaster position="top-left" />
        </>
    );
}
