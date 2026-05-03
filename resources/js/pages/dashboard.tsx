import { Head, router, Link } from '@inertiajs/react';
import { DateRangePicker } from '@/components/date-range-picker';
import {
    useAutoApplyFilters,
    useHasActiveFilterParams,
} from '@/hooks/use-auto-apply-filters';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import {
    CheckCircle,
    XCircle,
    DollarSign,
    Settings,
    Camera,
    Users,
} from 'lucide-react';

interface CurrencyStat {
    currency: string;
    total: number;
    paid: number;
    unpaid: number;
}

interface DashboardProps {
    currencyStats: CurrencyStat[];
    filters: { from: string | null; to: string | null };
}

function formatNumber(value: number): string {
    return Math.abs(value).toLocaleString('en-US', {
        maximumFractionDigits: 0,
    });
}

function CurrencyIcon({ currency }: { currency: string }) {
    if (
        currency === '$' ||
        currency.toLowerCase().includes('dollar') ||
        currency === 'USD'
    ) {
        return (
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-500">
                <DollarSign className="h-6 w-6" />
            </div>
        );
    }
    return (
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-500">
            {currency}
        </div>
    );
}

export default function Dashboard({ currencyStats, filters }: DashboardProps) {
    const { flash } = usePage<{ flash: { success?: string; error?: string } }>()
        .props;
    const [from, setFrom] = useState(filters.from || '');
    const [to, setTo] = useState(filters.to || '');
    const hasActiveFilters = useHasActiveFilterParams(['from', 'to']);

    useAutoApplyFilters('/', { from, to });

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

    function clearFilters() {
        router.get('/', {}, { preserveScroll: true, replace: true });
    }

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
                        {hasActiveFilters && (
                            <Button variant="outline" onClick={clearFilters}>
                                مسح الفلاتر
                            </Button>
                        )}
                    </div>
                </div>

                {/* Currency Stats Cards */}
                <div className="space-y-4">
                    {currencyStats.map((stat) => (
                        <div
                            key={stat.currency}
                            className="grid grid-cols-1 gap-4 md:grid-cols-3"
                        >
                            {/* Total Amount */}
                            <div className="flex items-center justify-between rounded-xl border-r-4 border-r-orange-400 bg-card p-5 shadow-sm">
                                <div className="text-right">
                                    <p className="text-sm text-muted-foreground">
                                        المبلغ الإجمالي
                                    </p>
                                    <p className="mt-1 text-2xl font-bold text-orange-500">
                                        {stat.currency === '$' ||
                                        stat.currency === 'USD'
                                            ? `${formatNumber(stat.total)} $`
                                            : `${stat.currency} ${formatNumber(stat.total)}`}
                                    </p>
                                </div>
                                <CurrencyIcon currency={stat.currency} />
                            </div>

                            {/* Total Paid */}
                            <div className="flex items-center justify-between rounded-xl border-r-4 border-r-green-500 bg-card p-5 shadow-sm">
                                <div className="text-right">
                                    <p className="text-sm text-muted-foreground">
                                        إجمالي المبلغ المدفوع
                                    </p>
                                    <p className="mt-1 text-2xl font-bold text-green-500">
                                        {stat.currency === '$' ||
                                        stat.currency === 'USD'
                                            ? `${formatNumber(stat.paid)} $`
                                            : `${stat.currency} ${formatNumber(stat.paid)}`}
                                    </p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-500">
                                    <CheckCircle className="h-6 w-6" />
                                </div>
                            </div>

                            {/* Total Unpaid */}
                            <div className="flex items-center justify-between rounded-xl border-r-4 border-r-red-500 bg-card p-5 shadow-sm">
                                <div className="text-right">
                                    <p className="text-sm text-muted-foreground">
                                        إجمالي المبلغ غير المدفوع
                                    </p>
                                    <p className="mt-1 text-2xl font-bold text-red-500">
                                        {stat.currency === '$' ||
                                        stat.currency === 'USD'
                                            ? `${stat.unpaid < 0 ? '-' : ''}${formatNumber(stat.unpaid)} $`
                                            : `${stat.currency} ${stat.unpaid < 0 ? '-' : ''}${formatNumber(stat.unpaid)}`}
                                    </p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-500">
                                    <XCircle className="h-6 w-6" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Quick Navigation Cards */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <Link
                        href="/customers"
                        className="flex items-center justify-between rounded-xl bg-gray-800 px-6 py-5 text-white shadow-md transition-transform hover:scale-[1.02] dark:bg-gray-900"
                    >
                        <span className="text-lg font-semibold">العملاء</span>
                        <Users className="h-8 w-8 opacity-80" />
                    </Link>
                    <Link
                        href="/expenses"
                        className="flex items-center justify-between rounded-xl bg-gray-800 px-6 py-5 text-white shadow-md transition-transform hover:scale-[1.02] dark:bg-gray-900"
                    >
                        <span className="text-lg font-semibold">مصروفات</span>
                        <Camera className="h-8 w-8 opacity-80" />
                    </Link>
                    <Link
                        href="/settings"
                        className="flex items-center justify-between rounded-xl bg-gray-800 px-6 py-5 text-white shadow-md transition-transform hover:scale-[1.02] dark:bg-gray-900"
                    >
                        <span className="text-lg font-semibold">اعدادات</span>
                        <Settings className="h-8 w-8 opacity-80" />
                    </Link>
                </div>
            </div>
            <Toaster position="top-left" />
        </>
    );
}
