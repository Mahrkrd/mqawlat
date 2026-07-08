import { Head, router, Link } from '@inertiajs/react';
import {
    CheckCircle,
    Wallet,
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
    debt: number;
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
            <div className="mx-auto w-full max-w-6xl space-y-8">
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

                {currencyStats.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-border/70 bg-card/40 py-16 text-center text-sm text-muted-foreground">
                        {t('common.noData')}
                    </div>
                )}

                <div className="space-y-6">
                    {currencyStats.map((stat) => {
                        const isUsd =
                            stat.currency === '$' || stat.currency === 'USD';
                        const fmt = (n: number) =>
                            isUsd
                                ? `${n < 0 ? '-' : ''}${formatNumber(n)} $`
                                : `${stat.currency} ${n < 0 ? '-' : ''}${formatNumber(n)}`;

                        return (
                            <section
                                key={stat.currency}
                                className="rounded-2xl border border-border/60 bg-card/40 p-5 shadow-sm"
                            >
                                <div className="mb-4 flex items-center gap-3">
                                    <CurrencyIcon currency={stat.currency} />
                                    <div>
                                        <h2 className="text-base font-semibold leading-tight">
                                            {isUsd
                                                ? 'USD'
                                                : stat.currency}
                                        </h2>
                                        <p className="text-xs text-muted-foreground">
                                            {t('dashboard.totalAmount')}:{' '}
                                            <span className="font-medium tabular-nums text-foreground">
                                                {fmt(stat.total)}
                                            </span>
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                    <div className="flex items-center justify-between rounded-xl border border-border/60 border-s-4 border-s-[var(--gold)] bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
                                        <div className="min-w-0">
                                            <p className="text-sm text-muted-foreground">
                                                {t('dashboard.totalAmount')}
                                            </p>
                                            <p className="mt-1 text-2xl font-bold tabular-nums">
                                                {fmt(stat.total)}
                                            </p>
                                        </div>
                                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[var(--gold)]/15 text-[var(--gold)]">
                                            <DollarSign className="size-6" />
                                        </div>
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
                                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                                            <CheckCircle className="size-6" />
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between rounded-xl border border-border/60 border-s-4 border-s-red-500 bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
                                        <div className="min-w-0">
                                            <p className="text-sm text-muted-foreground">
                                                {t('dashboard.debt')}
                                            </p>
                                            <p className="mt-1 text-2xl font-bold tabular-nums text-red-600 dark:text-red-400">
                                                {fmt(stat.debt)}
                                            </p>
                                        </div>
                                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-red-500/12 text-red-600 dark:text-red-400">
                                            <Wallet className="size-6" />
                                        </div>
                                    </div>
                                </div>
                            </section>
                        );
                    })}
                </div>

                <div>
                    <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                        {t('dashboard.quickActions')}
                    </h2>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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
            </div>
            <Toaster position="top-left" />
        </>
    );
}
