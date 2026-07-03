import { Badge } from '@/components/ui/badge';
import { useNumerals } from '@/hooks/use-numerals';

export function CurrencyBadge({
    amount,
    currency,
}: {
    amount: number;
    currency?: string;
}) {
    const { fmt } = useNumerals();

    return (
        <Badge variant="outline">
            {fmt(amount)} {currency || ''}
        </Badge>
    );
}
