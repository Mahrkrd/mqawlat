import { Head, useForm } from '@inertiajs/react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { FileUpload } from '@/components/file-upload';
import InputError from '@/components/input-error';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Toaster } from '@/components/ui/sonner';
import { useAppearance  } from '@/hooks/use-appearance';
import type {Appearance} from '@/hooks/use-appearance';
import { useFlashToast } from '@/hooks/use-flash-toast';
import type { Client } from '@/types/auth';

interface Props {
    client: Client | null;
    canEdit: boolean;
}

const themes = (t: (key: string) => string): { value: Appearance; label: string; icon: typeof Sun }[] => [
    { value: 'light', label: t('settings.themeLight'), icon: Sun },
    { value: 'dark', label: t('settings.themeDark'), icon: Moon },
    { value: 'system', label: t('settings.themeSystem'), icon: Monitor },
];

export default function SettingsIndex({ client, canEdit }: Props) {
    const { t } = useTranslation();
    useFlashToast();

    const { appearance, updateAppearance } = useAppearance();

    const { data, setData, post, processing, errors } = useForm({
        system_name: client?.system_name || '',
        system_icon: null as File | null,
        favicon: null as File | null,
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post('/settings', { forceFormData: true });
    }

    return (
        <>
            <Head title={t('settings.title')} />
            <div className="mx-auto max-w-2xl space-y-6">
                <PageHeader title={t('settings.title')} />

                {/* System Branding - editable by operational staff (Admin) */}
                {canEdit && (
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('settings.systemBranding')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label>{t('settings.systemName')}</Label>
                                        <Input
                                            value={data.system_name}
                                            onChange={(e) =>
                                                setData(
                                                    'system_name',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder={t('settings.systemNamePlaceholder')}
                                        />
                                        <InputError
                                            message={errors.system_name}
                                        />
                                    </div>
                                    <FileUpload
                                        name="system_icon"
                                        label={t('settings.systemIcon')}
                                        currentUrl={client?.system_icon}
                                        onChange={(file) =>
                                            setData('system_icon', file)
                                        }
                                    />
                                    <InputError message={errors.system_icon} />
                                    <FileUpload
                                        name="favicon"
                                        label={t('settings.favicon')}
                                        currentUrl={client?.favicon}
                                        onChange={(file) =>
                                            setData('favicon', file)
                                        }
                                    />
                                    <InputError message={errors.favicon} />
                                </div>

                                <div className="flex gap-2 pt-2">
                                    <Button type="submit" disabled={processing}>
                                        {t('settings.saveBranding')}
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                {/* Theme Toggle */}
                <Card>
                    <CardHeader>
                        <CardTitle>{t('settings.appearance')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-3">
                            {themes(t).map(({ value, label, icon: Icon }) => (
                                <button
                                    key={value}
                                    type="button"
                                    onClick={() => updateAppearance(value)}
                                    className={`flex flex-1 flex-col items-center gap-2 rounded-lg border-2 p-4 transition-colors ${
                                        appearance === value
                                            ? 'border-primary bg-primary/5'
                                            : 'border-border hover:border-primary/40'
                                    }`}
                                >
                                    <Icon className="h-6 w-6" />
                                    <span className="text-sm font-medium">
                                        {label}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
            <Toaster position="top-left" />
        </>
    );
}

SettingsIndex.layout = {
    breadcrumbs: [{ title: 'settings.title', href: '/settings' }],
};
