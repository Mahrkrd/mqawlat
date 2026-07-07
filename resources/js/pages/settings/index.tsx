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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Toaster } from '@/components/ui/sonner';
import { Switch } from '@/components/ui/switch';
import { useAppearance  } from '@/hooks/use-appearance';
import type {Appearance} from '@/hooks/use-appearance';
import { useFlashToast } from '@/hooks/use-flash-toast';
import type { Client } from '@/types/auth';

interface Props {
    client: Client;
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
        name: client.name || '',
        phone: client.phone || '',
        email: client.email || '',
        address: client.address || '',
        system_name: client.system_name || '',
        system_icon: null as File | null,
        favicon: null as File | null,
        report_header_bg: null as File | null,
        report_stamp: null as File | null,
        email_report_enabled: client.email_report_enabled ?? false,
        email_report_address: client.email_report_address || '',
        email_report_frequency: client.email_report_frequency || 'weekly',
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
                                        currentUrl={client.system_icon}
                                        onChange={(file) =>
                                            setData('system_icon', file)
                                        }
                                    />
                                    <InputError message={errors.system_icon} />
                                    <FileUpload
                                        name="favicon"
                                        label={t('settings.favicon')}
                                        currentUrl={client.favicon}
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

                {/* Email Reports - editable by operational staff (Admin) */}
                {canEdit && (
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('settings.emailReports')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="flex items-center justify-between rounded-lg border p-4">
                                    <div className="space-y-0.5">
                                        <Label>
                                            {t('settings.enableEmailReports')}
                                        </Label>
                                        <p className="text-xs text-muted-foreground">
                                            {t('settings.emailReportsHint')}
                                        </p>
                                    </div>
                                    <Switch
                                        checked={data.email_report_enabled}
                                        onCheckedChange={(checked) =>
                                            setData(
                                                'email_report_enabled',
                                                checked,
                                            )
                                        }
                                    />
                                </div>
                                {data.email_report_enabled && (
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <Label>
                                                {t('settings.reportEmail')} *
                                            </Label>
                                            <Input
                                                type="email"
                                                value={
                                                    data.email_report_address
                                                }
                                                onChange={(e) =>
                                                    setData(
                                                        'email_report_address',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="example@email.com"
                                            />
                                            <InputError
                                                message={
                                                    errors.email_report_address
                                                }
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>
                                                {t('settings.reportFrequency')}
                                            </Label>
                                            <Select
                                                value={
                                                    data.email_report_frequency
                                                }
                                                onValueChange={(v) =>
                                                    setData(
                                                        'email_report_frequency',
                                                        v as
                                                            | 'daily'
                                                            | 'weekly'
                                                            | 'monthly',
                                                    )
                                                }
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder={t('settings.selectFrequency')} />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="daily">
                                                        {t('settings.daily')}
                                                    </SelectItem>
                                                    <SelectItem value="weekly">
                                                        {t('settings.weekly')}
                                                    </SelectItem>
                                                    <SelectItem value="monthly">
                                                        {t('settings.monthly')}
                                                    </SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <InputError
                                                message={
                                                    errors.email_report_frequency
                                                }
                                            />
                                        </div>
                                    </div>
                                )}

                                <div className="flex gap-2 pt-2">
                                    <Button type="submit" disabled={processing}>
                                        {t('settings.saveEmailSettings')}
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                {/* Client Info & Report Files - All Users */}
                <Card>
                    <CardHeader>
                        <CardTitle>{t('settings.clientInfo')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label>{t('common.name')} *</Label>
                                    <Input
                                        value={data.name}
                                        onChange={(e) =>
                                            setData('name', e.target.value)
                                        }
                                    />
                                    <InputError message={errors.name} />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.phone')}</Label>
                                    <Input
                                        value={data.phone}
                                        onChange={(e) =>
                                            setData('phone', e.target.value)
                                        }
                                    />
                                    <InputError message={errors.phone} />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.email')}</Label>
                                    <Input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                    />
                                    <InputError message={errors.email} />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.address')}</Label>
                                    <Input
                                        value={data.address}
                                        onChange={(e) =>
                                            setData('address', e.target.value)
                                        }
                                    />
                                    <InputError message={errors.address} />
                                </div>
                            </div>

                            <hr className="my-2" />

                            <h3 className="text-sm font-medium text-muted-foreground">
                                {t('settings.reportFiles')}
                            </h3>
                            <div className="grid gap-4 md:grid-cols-2">
                                <FileUpload
                                    name="report_header_bg"
                                    label={t('settings.reportHeaderBg')}
                                    currentUrl={client.report_header_bg}
                                    onChange={(file) =>
                                        setData('report_header_bg', file)
                                    }
                                />
                                <InputError message={errors.report_header_bg} />

                                <FileUpload
                                    name="report_stamp"
                                    label={t('settings.reportStamp')}
                                    currentUrl={client.report_stamp}
                                    onChange={(file) =>
                                        setData('report_stamp', file)
                                    }
                                />
                                <InputError message={errors.report_stamp} />
                            </div>

                            {canEdit && (
                                <div className="flex gap-2 pt-2">
                                    <Button type="submit" disabled={processing}>
                                        {t('settings.saveSettings')}
                                    </Button>
                                </div>
                            )}
                        </form>
                    </CardContent>
                </Card>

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
