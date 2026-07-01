import { useForm, Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import InputError from '@/components/input-error';

export default function CustomerLogin() {
    const { t } = useTranslation();
    const { data, setData, post, processing, errors } = useForm({
        login_email: '',
        password: '',
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post('/portal/login');
    }

    return (
        <>
            <Head title={`${t('customerPortal.title')} - ${t('auth.loginTitle')}`} />
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">
                        {t('customerPortal.title')}
                    </CardTitle>
                    <CardDescription>
                        {t('customerPortal.loginDescription')}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="login_email">
                                {t('auth.email')}
                            </Label>
                            <Input
                                id="login_email"
                                type="email"
                                value={data.login_email}
                                onChange={(e) =>
                                    setData('login_email', e.target.value)
                                }
                                autoFocus
                            />
                            <InputError message={errors.login_email} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">{t('auth.password')}</Label>
                            <Input
                                id="password"
                                type="password"
                                value={data.password}
                                onChange={(e) =>
                                    setData('password', e.target.value)
                                }
                            />
                            <InputError message={errors.password} />
                        </div>
                        <Button
                            type="submit"
                            className="w-full"
                            disabled={processing}
                        >
                            {t('auth.loginTitle')}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </>
    );
}
