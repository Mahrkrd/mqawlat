import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

type StatTone = 'primary' | 'gold' | 'green' | 'red' | 'muted';

interface StatCardProps {
    title: string;
    value: string | number;
    icon?: LucideIcon;
    description?: string;
    tone?: StatTone;
}

const toneStyles: Record<StatTone, string> = {
    primary: 'bg-primary/10 text-primary',
    gold: 'bg-[var(--gold)]/15 text-[var(--gold)]',
    green: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400',
    red: 'bg-red-500/12 text-red-600 dark:text-red-400',
    muted: 'bg-muted text-muted-foreground',
};

export function StatCard({
    title,
    value,
    icon: Icon,
    description,
    tone = 'primary',
}: StatCardProps) {
    return (
        <Card className="overflow-hidden transition-shadow hover:shadow-md">
            <CardContent className="flex items-center gap-4 p-5">
                {Icon && (
                    <div
                        className={cn(
                            'flex size-12 shrink-0 items-center justify-center rounded-xl',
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
                        {typeof value === 'number'
                            ? value.toLocaleString()
                            : value}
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
