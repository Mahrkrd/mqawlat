import type { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useNumerals } from '@/hooks/use-numerals';
import { cn } from '@/lib/utils';

type StatTone = 'primary' | 'gold' | 'green' | 'red' | 'muted';

interface StatCardProps {
    title: string;
    value: string | number;
    icon?: LucideIcon;
    description?: string;
    tone?: StatTone;
}

const toneStyles: Record<StatTone, string> = {
    primary:
        'bg-gradient-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/20',
    gold: 'bg-gradient-to-br from-[var(--gold)]/25 to-[var(--gold)]/5 text-[var(--gold)] ring-1 ring-[var(--gold)]/25',
    green: 'bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 text-emerald-600 ring-1 ring-emerald-500/20 dark:text-emerald-400',
    red: 'bg-gradient-to-br from-red-500/20 to-red-500/5 text-red-600 ring-1 ring-red-500/20 dark:text-red-400',
    muted: 'bg-muted text-muted-foreground ring-1 ring-border',
};

export function StatCard({
    title,
    value,
    icon: Icon,
    description,
    tone = 'primary',
}: StatCardProps) {
    const { fmt } = useNumerals();

    return (
        <Card className="overflow-hidden transition-all duration-200 hover:-translate-y-0.5">
            <CardContent className="flex items-center gap-4 p-5">
                {Icon && (
                    <div
                        className={cn(
                            'flex size-12 shrink-0 items-center justify-center rounded-2xl',
                            toneStyles[tone],
                        )}
                    >
                        <Icon className="size-6" />
                    </div>
                )}
                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-muted-foreground">
                        {title}
                    </p>
                    <p className="mt-0.5 text-2xl font-bold tracking-tight tabular-nums">
                        {typeof value === 'number' ? fmt(value) : value}
                    </p>
                    {description && (
                        <p className="truncate text-xs text-muted-foreground">
                            {description}
                        </p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
