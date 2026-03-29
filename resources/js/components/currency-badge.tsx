import { Badge } from '@/components/ui/badge';

export function CurrencyBadge({
    amount,
    currency,
}: {
    amount: number;
    currency?: string;
}) {
    return (
        <Badge variant="outline">
            {amount.toLocaleString()} {currency || ''}
        </Badge>
    );
}
