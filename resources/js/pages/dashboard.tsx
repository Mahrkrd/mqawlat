import { Head, router, Link } from '@inertiajs/react';
import {
    CheckCircle,
    XCircle,
    DollarSign,
    Settings,
    Camera,
    Users,
} from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DateRangePicker } from '@/components/date-range-picker';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import {
    useAutoApplyFilters,
    useHasActiveFilterParams,
} from '@/hooks/use-auto-apply-filters';
import { useFlashToast } from '@/hooks/use-flash-toast';
import { useNumerals } from '@/hooks/use-numerals';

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

function CurrencyIcon({ currency }: { currency: string }) {
    const isUsd =
        currency === '$' ||
        currency.toLowerCase().includes('dollar') ||
        currency === 'USD';

    return (
        <div className="flex size-12 items-center justify-center rounded-xl bg-[var(--gold)]/15 text-[var(--gold)]">
            {isUsd ? (
                <DollarSign className="size-6" />
            ) : (
                <span className="text-sm font-bold">{currency}</span>
            )}
        </div>
    );
}

export default function Dashboard({ currencyStats, filters }: DashboardProps) {
    const { t } = useTranslation();
    const { fmt: formatNum } = useNumerals();
    const formatNumber = (value: number) =>
        formatNum(Math.abs(value), { maximumFractionDigits: 0 });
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
                <PageHeader
                    title={t('dashboard.title')}
                    actions={
                        <>
                            <DateRangePicker
                                from={from}
                                to={to}
                                onChange={(f, toDate) => {
                                    setFrom(f);
                                    setTo(toDate);
                                }}
                            />
                            <Button onClick={applyFilter}>
                                {t('common.apply')}
                            </Button>
                            <Button
                                variant="outline"
                                onClick={clearFilters}
                                disabled={!hasActiveFilters}
                            >
                                {t('common.clearFilters')}
                            </Button>
                        </>
                    }
                />

                <div className="space-y-4">
                    {currencyStats.map((stat) => {
                        const isUsd =
                            stat.currency === '$' || stat.currency === 'USD';
                        const fmt = (n: number) =>
                            isUsd
                                ? `${n < 0 ? '-' : ''}${formatNumber(n)} $`
                                : `${stat.currency} ${n < 0 ? '-' : ''}${formatNumber(n)}`;

                        return (
                            <div
                                key={stat.currency}
                                className="grid grid-cols-1 gap-4 md:grid-cols-3"
                            >
                                <div className="flex items-center justify-between rounded-xl border border-border/60 border-s-4 border-s-[var(--gold)] bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
                                    <div className="min-w-0">
                                        <p className="text-sm text-muted-foreground">
                                            {t('dashboard.totalAmount')}
                                        </p>
                                        <p className="mt-1 text-2xl font-bold tabular-nums">
                                            {fmt(stat.total)}
                                        </p>
                                    </div>
                                    <CurrencyIcon currency={stat.currency} />
                                </div>

                                <div className="flex items-center justify-between rounded-xl border border-border/60 border-s-4 border-s-emerald-500 bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
                                    <div className="min-w-0">
                                        <p className="text-sm text-muted-foreground">
                                            {t('dashboard.totalPaid')}
                                        </p>
                                        <p className="mt-1 text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                                            {fmt(stat.paid)}
                                        </p>
                                    </div>
                                    <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                                        <CheckCircle className="size-6" />
                                    </div>
                                </div>

                                <div className="flex items-center justify-between rounded-xl border border-border/60 border-s-4 border-s-red-500 bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
                                    <div className="min-w-0">
                                        <p className="text-sm text-muted-foreground">
                                            {t('dashboard.totalUnpaid')}
                                        </p>
                                        <p className="mt-1 text-2xl font-bold tabular-nums text-red-600 dark:text-red-400">
                                            {fmt(stat.unpaid)}
                                        </p>
                                    </div>
                                    <div className="flex size-12 items-center justify-center rounded-xl bg-red-500/12 text-red-600 dark:text-red-400">
                                        <XCircle className="size-6" />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {[
                        {
                            href: '/customers',
                            label: t('common.customers'),
                            icon: Users,
                        },
                        {
                            href: '/expenses',
                            label: t('dashboard.quickExpenses'),
                            icon: Camera,
                        },
                        {
                            href: '/settings',
                            label: t('common.settings'),
                            icon: Settings,
                        },
                    ].map(({ href, label, icon: Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            className="group flex items-center justify-between rounded-xl bg-gradient-to-br from-primary to-[color-mix(in_oklch,var(--primary)_72%,black)] px-6 py-5 text-primary-foreground shadow-md ring-1 ring-white/10 transition-all hover:shadow-lg hover:ring-[var(--gold)]/50"
                        >
                            <span className="text-lg font-semibold">
                                {label}
                            </span>
                            <Icon className="size-8 opacity-80 transition-transform group-hover:scale-110" />
                        </Link>
                    ))}
                </div>
            </div>
            <Toaster position="top-left" />
        </>
    );
}
