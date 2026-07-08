import { Head, useForm, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import InputError from '@/components/input-error';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Customer } from '@/types/auth';

export default function CustomerEdit({ customer }: { customer: Customer }) {
    const { t } = useTranslation();
    const { data, setData, put, processing, errors } = useForm({
        name: customer.name,
        phone: customer.phone || '',
        address: customer.address || '',
        rep: customer.rep || '',
        login_email: customer.login_email || '',
        login_password: '',
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        put(`/customers/${customer.id}`);
    }

    return (
        <>
            <Head title={t('customers.edit')} />
            <div className="mx-auto max-w-2xl space-y-4">
                <PageHeader
                    title={`${t('customers.edit')}: ${customer.name}`}
                />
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
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.address')}</Label>
                                    <Input
                                        value={data.address}
                                        onChange={(e) =>
                                            setData('address', e.target.value)
                                        }
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.representative')}</Label>
                                    <Input
                                        value={data.rep}
                                        onChange={(e) =>
                                            setData('rep', e.target.value)
                                        }
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('customers.loginEmail')} *</Label>
                                    <Input
                                        type="email"
                                        required
                                        value={data.login_email}
                                        onChange={(e) =>
                                            setData(
                                                'login_email',
                                                e.target.value,
                                            )
                                        }
                                    />
                                    <InputError message={errors.login_email} />
                                </div>
                                <div className="space-y-2">
                                    <Label>
                                        {t('customers.newPasswordKeep')}
                                    </Label>
                                    <Input
                                        type="password"
                                        value={data.login_password}
                                        onChange={(e) =>
                                            setData(
                                                'login_password',
                                                e.target.value,
                                            )
                                        }
                                    />
                                    <InputError
                                        message={errors.login_password}
                                    />
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button type="submit" disabled={processing}>
                                    {t('common.update')}
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href="/customers">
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
