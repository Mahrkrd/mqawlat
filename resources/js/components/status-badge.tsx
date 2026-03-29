import { Badge } from '@/components/ui/badge';

export function StatusBadge({ status }: { status: 'paid' | 'unpaid' }) {
    return (
        <Badge variant={status === 'paid' ? 'default' : 'destructive'}>
            {status === 'paid' ? 'مدفوع' : 'غير مدفوع'}
        </Badge>
    );
}
