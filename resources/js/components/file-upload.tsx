import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface FileUploadProps {
    name: string;
    label: string;
    accept?: string;
    currentUrl?: string | null;
    onChange: (file: File | null) => void;
}

export function FileUpload({
    name,
    label,
    accept = 'image/*',
    currentUrl,
    onChange,
}: FileUploadProps) {
    return (
        <div className="space-y-2">
            <Label htmlFor={name}>{label}</Label>
            {currentUrl && (
                <img
                    src={`/storage/${currentUrl}`}
                    alt={label}
                    className="h-20 rounded border object-contain"
                />
            )}
            <Input
                id={name}
                type="file"
                accept={accept}
                onChange={(e) => onChange(e.target.files?.[0] ?? null)}
            />
        </div>
    );
}
