import { Head, useForm, Link, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { FileUpload } from '@/components/file-upload';
import InputError from '@/components/input-error';
import { PageHeader } from '@/components/page-header';
import type { User } from '@/types/auth';

interface Props {
    user: User;
}

export default function UserEdit({ user }: Props) {
    const { t } = useTranslation();
    const { data, setData, processing, errors } = useForm({
        name: user.name,
        email: user.email,
        password: '',
        password_confirmation: '',
        avatar: null as File | null,
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        router.post(
            `/users/${user.id}`,
            {
                ...data,
                _method: 'put',
            },
            { forceFormData: true },
        );
    }

    return (
        <>
            <Head title={t('users.edit')} />
            <div className="mx-auto max-w-2xl space-y-4">
                <PageHeader title={t('users.edit')} />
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
                                    <Label>{t('users.newPasswordKeep')}</Label>
                                    <Input
                                        type="password"
                                        value={data.password}
                                        onChange={(e) =>
                                            setData('password', e.target.value)
                                        }
                                        placeholder={t('users.newPassword')}
                                    />
                                    <InputError message={errors.password} />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.confirmPassword')}</Label>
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

UserEdit.layout = {
    breadcrumbs: [
        { title: 'المستخدمين', href: '/users' },
        { title: 'تعديل مستخدم', href: '#' },
    ],
};
