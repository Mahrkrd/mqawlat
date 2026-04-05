import { Head, useForm, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileUpload } from '@/components/file-upload';
import { Switch } from '@/components/ui/switch';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import InputError from '@/components/input-error';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { useEffect } from 'react';
import { useAppearance, type Appearance } from '@/hooks/use-appearance';
import { Monitor, Moon, Sun } from 'lucide-react';
import type { Client } from '@/types/auth';

interface Props {
    client: Client;
    isSuperAdmin: boolean;
}

const themes: { value: Appearance; label: string; icon: typeof Sun }[] = [
    { value: 'light', label: 'فاتح', icon: Sun },
    { value: 'dark', label: 'داكن', icon: Moon },
    { value: 'system', label: 'تلقائي', icon: Monitor },
];

export default function SettingsIndex({ client, isSuperAdmin }: Props) {
    const { flash } = usePage<{ flash: { success?: string; error?: string } }>()
        .props;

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

    useEffect(() => {
        if (flash?.success) toast.success(flash.success);
        if (flash?.error) toast.error(flash.error);
    }, [flash]);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post('/settings', { forceFormData: true });
    }

    return (
        <>
            <Head title="الإعدادات" />
            <div className="mx-auto max-w-2xl space-y-6">
                <h1 className="text-2xl font-bold">الإعدادات</h1>

                {/* System Branding - Super Admin Only */}
                {isSuperAdmin && (
                    <Card>
                        <CardHeader>
                            <CardTitle>هوية النظام</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label>اسم النظام</Label>
                                        <Input
                                            value={data.system_name}
                                            onChange={(e) =>
                                                setData(
                                                    'system_name',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="مثال: نظام دلور"
                                        />
                                        <InputError
                                            message={errors.system_name}
                                        />
                                    </div>
                                    <FileUpload
                                        name="system_icon"
                                        label="أيقونة النظام"
                                        currentUrl={client.system_icon}
                                        onChange={(file) =>
                                            setData('system_icon', file)
                                        }
                                    />
                                    <InputError message={errors.system_icon} />
                                    <FileUpload
                                        name="favicon"
                                        label="أيقونة المتصفح (Favicon)"
                                        currentUrl={client.favicon}
                                        onChange={(file) =>
                                            setData('favicon', file)
                                        }
                                    />
                                    <InputError message={errors.favicon} />
                                </div>

                                <div className="flex gap-2 pt-2">
                                    <Button type="submit" disabled={processing}>
                                        حفظ هوية النظام
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                {/* Email Reports - Super Admin Only */}
                {isSuperAdmin && (
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                إرسال التقارير بالبريد الإلكتروني
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="flex items-center justify-between rounded-lg border p-4">
                                    <div className="space-y-0.5">
                                        <Label>تفعيل إرسال التقارير</Label>
                                        <p className="text-xs text-muted-foreground">
                                            إرسال تقارير المصروفات والحركات
                                            كملفات Excel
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
                                                البريد الإلكتروني للتقارير *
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
                                            <Label>تكرار الإرسال</Label>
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
                                                    <SelectValue placeholder="اختر التكرار" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="daily">
                                                        يومياً
                                                    </SelectItem>
                                                    <SelectItem value="weekly">
                                                        أسبوعياً
                                                    </SelectItem>
                                                    <SelectItem value="monthly">
                                                        شهرياً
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
                                        حفظ إعدادات البريد
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                {/* Client Info & Report Files - All Users */}
                <Card>
                    <CardHeader>
                        <CardTitle>معلومات العميل</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label>الاسم *</Label>
                                    <Input
                                        value={data.name}
                                        onChange={(e) =>
                                            setData('name', e.target.value)
                                        }
                                    />
                                    <InputError message={errors.name} />
                                </div>
                                <div className="space-y-2">
                                    <Label>الهاتف</Label>
                                    <Input
                                        value={data.phone}
                                        onChange={(e) =>
                                            setData('phone', e.target.value)
                                        }
                                    />
                                    <InputError message={errors.phone} />
                                </div>
                                <div className="space-y-2">
                                    <Label>البريد الإلكتروني</Label>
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
                                    <Label>العنوان</Label>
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
                                ملفات التقارير
                            </h3>
                            <div className="grid gap-4 md:grid-cols-2">
                                <FileUpload
                                    name="report_header_bg"
                                    label="خلفية رأس التقرير"
                                    currentUrl={client.report_header_bg}
                                    onChange={(file) =>
                                        setData('report_header_bg', file)
                                    }
                                />
                                <InputError message={errors.report_header_bg} />

                                <FileUpload
                                    name="report_stamp"
                                    label="ختم التقرير"
                                    currentUrl={client.report_stamp}
                                    onChange={(file) =>
                                        setData('report_stamp', file)
                                    }
                                />
                                <InputError message={errors.report_stamp} />
                            </div>

                            <div className="flex gap-2 pt-2">
                                <Button type="submit" disabled={processing}>
                                    حفظ الإعدادات
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {/* Theme Toggle */}
                <Card>
                    <CardHeader>
                        <CardTitle>المظهر</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-3">
                            {themes.map(({ value, label, icon: Icon }) => (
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
    breadcrumbs: [{ title: 'الإعدادات', href: '/settings' }],
};
