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
    return (
        <div className="flex items-end gap-4">
            <div className="space-y-1">
                <Label>من</Label>
                <Input
                    type="date"
                    value={from}
                    onChange={(e) => onChange(e.target.value, to)}
                />
            </div>
            <div className="space-y-1">
                <Label>إلى</Label>
                <Input
                    type="date"
                    value={to}
                    onChange={(e) => onChange(from, e.target.value)}
                />
            </div>
        </div>
    );
}
