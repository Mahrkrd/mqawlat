import { useTranslation } from 'react-i18next';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface DateRangePickerProps {
    from?: string;
    to?: string;
    onChange: (from: string, to: string) => void;
}

export function DateRangePicker({
    from = '',
    to = '',
    onChange,
}: DateRangePickerProps) {
    const { t } = useTranslation();

    return (
        <div className="grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto sm:items-end sm:gap-4">
            <div className="space-y-1">
                <Label>{t('common.from')}</Label>
                <Input
                    type="date"
                    className="w-full sm:w-auto"
                    value={from}
                    onChange={(e) => onChange(e.target.value, to)}
                />
            </div>
            <div className="space-y-1">
                <Label>{t('common.to')}</Label>
                <Input
                    type="date"
                    className="w-full sm:w-auto"
                    value={to}
                    onChange={(e) => onChange(from, e.target.value)}
                />
            </div>
        </div>
    );
}
