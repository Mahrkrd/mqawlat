import { Head, useForm, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { FileUpload } from '@/components/file-upload';
import InputError from '@/components/input-error';
import { PageHeader } from '@/components/page-header';

export default function UserCreate() {
    const { t } = useTranslation();
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        permission: '',
        avatar: null as File | null,
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post('/users', { forceFormData: true });
    }

    return (
        <>
            <Head title={t('users.add')} />
            <div className="mx-auto max-w-2xl space-y-4">
                <PageHeader title={t('users.addNew')} />
                <Card>
                    <CardContent className="pt-6">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label>{t('common.name')} *</Label>
                                    <Input
                                        value={data.name}
                                        onChange={(e) =>
                                            setData('name', e.target.value)
                                        }
                                        placeholder={t('users.namePlaceholder')}
                                    />
                                    <InputError message={errors.name} />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.email')} *</Label>
                                    <Input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        placeholder="example@email.com"
                                    />
                                    <InputError message={errors.email} />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.password')} *</Label>
                                    <Input
                                        type="password"
                                        value={data.password}
                                        onChange={(e) =>
                                            setData('password', e.target.value)
                                        }
                                        placeholder={t('common.password')}
                                    />
                                    <InputError message={errors.password} />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.confirmPassword')} *</Label>
                                    <Input
                                        type="password"
                                        value={data.password_confirmation}
                                        onChange={(e) =>
                                            setData(
                                                'password_confirmation',
                                                e.target.value,
                                            )
                                        }
                                        placeholder={t('common.confirmPassword')}
                                    />
                                    <InputError
                                        message={errors.password_confirmation}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.role')} *</Label>
                                    <Select
                                        value={data.permission}
                                        onValueChange={(v) =>
                                            setData('permission', v)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder={t('users.selectRole')} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="admin">
                                                {t('users.admin')}
                                            </SelectItem>
                                            <SelectItem value="user">
                                                {t('users.user')}
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.permission} />
                                </div>
                            </div>

                            <FileUpload
                                name="avatar"
                                label={t('users.avatar')}
                                onChange={(file) => setData('avatar', file)}
                            />
                            <InputError message={errors.avatar} />

                            <div className="flex gap-2">
                                <Button type="submit" disabled={processing}>
                                    {t('common.save')}
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href="/users">
                                        {t('common.cancel')}
                                    </Link>
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

UserCreate.layout = {
    breadcrumbs: [
        { title: 'المستخدمين', href: '/users' },
        { title: 'إضافة مستخدم', href: '/users/create' },
    ],
};
