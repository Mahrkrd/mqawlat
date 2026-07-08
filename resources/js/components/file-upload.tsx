import { useState } from 'react';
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
    const [preview, setPreview] = useState<string | null>(null);

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0] ?? null;
        onChange(file);

        if (file) {
            const url = URL.createObjectURL(file);
            setPreview(url);
        } else {
            setPreview(null);
        }
    }

    const displayUrl =
        preview ?? (currentUrl ? `/storage/${currentUrl}` : null);

    return (
        <div className="space-y-2">
            <Label htmlFor={name}>{label}</Label>
            {displayUrl && (
                <img
                    src={displayUrl}
                    alt={label}
                    className="h-20 rounded border object-contain"
                />
            )}
            <Input
                id={name}
                type="file"
                accept={accept}
                onChange={handleChange}
            />
        </div>
    );
}
