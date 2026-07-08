import { Head, router } from '@inertiajs/react';
import { Receipt, ArrowDownCircle, ArrowUpCircle, Scale } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DateRangePicker } from '@/components/date-range-picker';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
    useAutoApplyFilters,
    useHasActiveFilterParams,
} from '@/hooks/use-auto-apply-filters';
import { useNumerals } from '@/hooks/use-numerals';
import { cn } from '@/lib/utils';

interface ReportData {
    totalExpenses: number;
    totalDeposits: number;
    totalWithdrawals: number;
}

interface ReportProps {
    report: Record<string, ReportData>;
    filters: { from: string | null; to: string | null };
}

type Tone = 'red' | 'green' | 'gold';

const toneStyles: Record<
    Tone,
    { accent: string; icon: string; value: string }
> = {
    red: {
        accent: 'border-s-red-500',
        icon: 'bg-red-500/12 text-red-600 dark:text-red-400',
        value: 'text-red-600 dark:text-red-400',
    },
    green: {
        accent: 'border-s-emerald-500',
        icon: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400',
        value: 'text-emerald-600 dark:text-emerald-400',
    },
    gold: {
        accent: 'border-s-[var(--gold)]',
        icon: 'bg-[var(--gold)]/15 text-[var(--gold)]',
        value: 'text-foreground',
    },
};

function isUsdCurrency(currency: string) {
    return (
        currency === '$' ||
        currency === 'USD' ||
        currency.toLowerCase().includes('dollar')
    );
}

export default function Reports({ report, filters }: ReportProps) {
    const { t } = useTranslation();
    const { fmt } = useNumerals();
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

    const currencies = Object.entries(report);

    return (
        <>
            <Head title={t('reports.title')} />
            <div className="space-y-6">
                <PageHeader
                    title={t('reports.title')}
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

                {currencies.length === 0 && (
                    <div className="rounded-xl border border-dashed border-border/70 bg-card/40 py-16 text-center text-sm text-muted-foreground">
                        {t('common.noData')}
                    </div>
                )}

                {currencies.map(([currency, data]) => {
                    const usd = isUsdCurrency(currency);
                    const money = (n: number) => {
                        const sign = n < 0 ? '-' : '';
                        const abs = fmt(Math.abs(n), {
                            maximumFractionDigits: 0,
                        });
                        return usd
                            ? `${sign}${abs} $`
                            : `${currency} ${sign}${abs}`;
                    };

                    const net =
                        data.totalDeposits -
                        data.totalWithdrawals -
                        data.totalExpenses;

                    const rows: {
                        key: string;
                        label: string;
                        value: number;
                        icon: typeof Receipt;
                        tone: Tone;
                    }[] = [
                        {
                            key: 'deposits',
                            label: t('reports.totalDeposits'),
                            value: data.totalDeposits,
                            icon: ArrowDownCircle,
                            tone: 'green',
                        },
                        {
                            key: 'expenses',
                            label: t('reports.totalExpenses'),
                            value: data.totalExpenses,
                            icon: Receipt,
                            tone: 'red',
                        },
                        {
                            key: 'withdrawals',
                            label: t('reports.totalWithdrawals'),
                            value: data.totalWithdrawals,
                            icon: ArrowUpCircle,
                            tone: 'red',
                        },
                    ];

                    return (
                        <section
                            key={currency}
                            className="rounded-2xl border border-border/60 bg-card/40 p-5 shadow-sm"
                        >
                            {/* Currency header + net balance */}
                            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="flex size-11 items-center justify-center rounded-xl bg-[var(--gold)]/15 text-sm font-bold text-[var(--gold)]">
                                        {usd ? '$' : currency}
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-semibold leading-tight">
                                            {t('reports.financialSummary')}
                                        </h2>
                                        <p className="text-xs text-muted-foreground">
                                            {currency}
                                        </p>
                                    </div>
                                </div>

                                <div className="text-end">
                                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                        {t('reports.netBalance')}
                                    </p>
                                    <p
                                        className={cn(
                                            'text-2xl font-bold tabular-nums',
                                            net < 0
                                                ? 'text-red-600 dark:text-red-400'
                                                : 'text-emerald-600 dark:text-emerald-400',
                                        )}
                                    >
                                        {money(net)}
                                    </p>
                                </div>
                            </div>

                            {/* Metric cards */}
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {rows.map(
                                    ({
                                        key,
                                        label,
                                        value,
                                        icon: Icon,
                                        tone,
                                    }) => {
                                        const styles = toneStyles[tone];
                                        return (
                                            <div
                                                key={key}
                                                className={cn(
                                                    'flex items-center justify-between rounded-xl border border-border/60 border-s-4 bg-card p-5 shadow-sm transition-shadow hover:shadow-md',
                                                    styles.accent,
                                                )}
                                            >
                                                <div className="min-w-0">
                                                    <p className="text-sm text-muted-foreground">
                                                        {label}
                                                    </p>
                                                    <p
                                                        className={cn(
                                                            'mt-1 text-2xl font-bold tabular-nums',
                                                            styles.value,
                                                        )}
                                                    >
                                                        {money(value)}
                                                    </p>
                                                </div>
                                                <div
                                                    className={cn(
                                                        'flex size-12 shrink-0 items-center justify-center rounded-xl',
                                                        styles.icon,
                                                    )}
                                                >
                                                    <Icon className="size-6" />
                                                </div>
                                            </div>
                                        );
                                    },
                                )}
                            </div>
                        </section>
                    );
                })}
            </div>
        </>
    );
}
