import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';

export function StatusBadge({ status }: { status: 'paid' | 'unpaid' }) {
    const { t } = useTranslation();

    return (
        <Badge variant={status === 'paid' ? 'default' : 'destructive'}>
            {status === 'paid' ? t('invoice.paid') : t('invoice.unpaid')}
        </Badge>
    );
}
