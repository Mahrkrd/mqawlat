import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

export function StatusBadge({ status }: { status: 'paid' | 'unpaid' }) {
    const { t } = useTranslation();
    const paid = status === 'paid';

    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
                paid
                    ? 'bg-emerald-500/12 text-emerald-700 ring-emerald-600/20 dark:text-emerald-400'
                    : 'bg-amber-500/12 text-amber-700 ring-amber-600/20 dark:text-amber-400',
            )}
        >
            <span
                className={cn(
                    'size-1.5 rounded-full',
                    paid ? 'bg-emerald-500' : 'bg-amber-500',
                )}
            />
            {paid ? t('invoice.paid') : t('invoice.unpaid')}
        </span>
    );
}
