import { Head, useForm, Link } from '@inertiajs/react';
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

export default function UserCreate() {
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
            <Head title="إضافة مستخدم" />
            <div className="mx-auto max-w-2xl space-y-4">
                <h1 className="text-2xl font-bold">إضافة مستخدم جديد</h1>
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
                                        placeholder="اسم المستخدم"
                                    />
                                    <InputError message={errors.name} />
                                </div>
                                <div className="space-y-2">
                                    <Label>البريد الإلكتروني *</Label>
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
                                    <Label>كلمة المرور *</Label>
                                    <Input
                                        type="password"
                                        value={data.password}
                                        onChange={(e) =>
                                            setData('password', e.target.value)
                                        }
                                        placeholder="كلمة المرور"
                                    />
                                    <InputError message={errors.password} />
                                </div>
                                <div className="space-y-2">
                                    <Label>تأكيد كلمة المرور *</Label>
                                    <Input
                                        type="password"
                                        value={data.password_confirmation}
                                        onChange={(e) =>
                                            setData(
                                                'password_confirmation',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="تأكيد كلمة المرور"
                                    />
                                    <InputError
                                        message={errors.password_confirmation}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>الدور *</Label>
                                    <Select
                                        value={data.permission}
                                        onValueChange={(v) =>
                                            setData('permission', v)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="اختر الدور" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="admin">
                                                مدير
                                            </SelectItem>
                                            <SelectItem value="user">
                                                مستخدم
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.permission} />
                                </div>
                            </div>

                            <FileUpload
                                name="avatar"
                                label="الصورة الشخصية"
                                onChange={(file) => setData('avatar', file)}
                            />
                            <InputError message={errors.avatar} />

                            <div className="flex gap-2">
                                <Button type="submit" disabled={processing}>
                                    حفظ
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href="/users">إلغاء</Link>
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
