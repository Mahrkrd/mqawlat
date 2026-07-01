import { Head, router, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { DateRangePicker } from '@/components/date-range-picker';
import {
    useAutoApplyFilters,
    useHasActiveFilterParams,
} from '@/hooks/use-auto-apply-filters';
import { useFlashToast } from '@/hooks/use-flash-toast';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import { useState } from 'react';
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
    const { t } = useTranslation();
    const [from, setFrom] = useState(filters.from || '');
    const [to, setTo] = useState(filters.to || '');
    const hasActiveFilters = useHasActiveFilterParams(['from', 'to']);

    useAutoApplyFilters('/', { from, to });
    useFlashToast();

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
            <Head title={t('dashboard.title')} />
            <div className="space-y-6">
                <div className="flex items-end justify-between gap-4">
                    <h1 className="text-2xl font-bold">{t('dashboard.title')}</h1>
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

                <div className="space-y-4">
                    {currencyStats.map((stat) => (
                        <div
                            key={stat.currency}
                            className="grid grid-cols-1 gap-4 md:grid-cols-3"
                        >
                            <div className="flex items-center justify-between rounded-xl border-r-4 border-r-orange-400 bg-card p-5 shadow-sm">
                                <div className="text-right">
                                    <p className="text-sm text-muted-foreground">
                                        {t('dashboard.totalAmount')}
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

                            <div className="flex items-center justify-between rounded-xl border-r-4 border-r-green-500 bg-card p-5 shadow-sm">
                                <div className="text-right">
                                    <p className="text-sm text-muted-foreground">
                                        {t('dashboard.totalPaid')}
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

                            <div className="flex items-center justify-between rounded-xl border-r-4 border-r-red-500 bg-card p-5 shadow-sm">
                                <div className="text-right">
                                    <p className="text-sm text-muted-foreground">
                                        {t('dashboard.totalUnpaid')}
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

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <Link
                        href="/customers"
                        className="flex items-center justify-between rounded-xl bg-gray-800 px-6 py-5 text-white shadow-md transition-transform hover:scale-[1.02] dark:bg-gray-900"
                    >
                        <span className="text-lg font-semibold">
                            {t('common.customers')}
                        </span>
                        <Users className="h-8 w-8 opacity-80" />
                    </Link>
                    <Link
                        href="/expenses"
                        className="flex items-center justify-between rounded-xl bg-gray-800 px-6 py-5 text-white shadow-md transition-transform hover:scale-[1.02] dark:bg-gray-900"
                    >
                        <span className="text-lg font-semibold">
                            {t('dashboard.quickExpenses')}
                        </span>
                        <Camera className="h-8 w-8 opacity-80" />
                    </Link>
                    <Link
                        href="/settings"
                        className="flex items-center justify-between rounded-xl bg-gray-800 px-6 py-5 text-white shadow-md transition-transform hover:scale-[1.02] dark:bg-gray-900"
                    >
                        <span className="text-lg font-semibold">
                            {t('common.settings')}
                        </span>
                        <Settings className="h-8 w-8 opacity-80" />
                    </Link>
                </div>
            </div>
            <Toaster position="top-left" />
        </>
    );
}
