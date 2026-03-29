import { Head, useForm, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import InputError from '@/components/input-error';

export default function CustomerCreate() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        phone: '',
        address: '',
        rep: '',
        login_email: '',
        login_password: '',
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post('/customers');
    }

    return (
        <>
            <Head title="إضافة عميل" />
            <div className="mx-auto max-w-2xl space-y-4">
                <h1 className="text-2xl font-bold">إضافة عميل جديد</h1>
                <Card>
                    <CardContent className="pt-6">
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
                                    <Label>العنوان</Label>
                                    <Input
                                        value={data.address}
                                        onChange={(e) =>
                                            setData('address', e.target.value)
                                        }
                                    />
                                    <InputError message={errors.address} />
                                </div>
                                <div className="space-y-2">
                                    <Label>المندوب</Label>
                                    <Input
                                        value={data.rep}
                                        onChange={(e) =>
                                            setData('rep', e.target.value)
                                        }
                                    />
                                    <InputError message={errors.rep} />
                                </div>
                                <div className="space-y-2">
                                    <Label>بريد الدخول (للبوابة)</Label>
                                    <Input
                                        type="email"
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
                                    <Label>كلمة مرور البوابة</Label>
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
                                    حفظ
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href="/customers">إلغاء</Link>
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
