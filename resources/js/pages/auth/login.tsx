import { useForm, Head, Link } from '@inertiajs/react';
import { LogIn, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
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

export default function Login({ status }: { status?: string }) {
    const { t } = useTranslation();
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post('/login');
    }

    return (
        <>
            <Head title={t('auth.loginTitle')} />
            <Card className="glass w-full max-w-md border-border/60 shadow-[var(--shadow-elevated)]">
                <CardHeader className="space-y-1 text-center">
                    <CardTitle className="text-2xl font-bold tracking-tight">
                        {t('auth.welcomeBack')}
                    </CardTitle>
                    <CardDescription>{t('auth.signIn')}</CardDescription>
                </CardHeader>
                <CardContent>
                    {status && (
                        <div className="mb-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                            {status}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="email">{t('auth.email')}</Label>
                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) =>
                                    setData('email', e.target.value)
                                }
                                autoComplete="email"
                                autoFocus
                            />
                            <InputError message={errors.email} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">
                                {t('auth.password')}
                            </Label>
                            <Input
                                id="password"
                                type="password"
                                value={data.password}
                                onChange={(e) =>
                                    setData('password', e.target.value)
                                }
                                autoComplete="current-password"
                            />
                            <InputError message={errors.password} />
                        </div>
                        <div className="flex items-center gap-2">
                            <Checkbox
                                id="remember"
                                checked={data.remember}
                                onCheckedChange={(checked) =>
                                    setData('remember', checked === true)
                                }
                            />
                            <Label
                                htmlFor="remember"
                                className="cursor-pointer text-sm font-normal text-muted-foreground"
                            >
                                {t('auth.rememberMe')}
                            </Label>
                        </div>
                        <Button
                            type="submit"
                            size="lg"
                            className="w-full"
                            disabled={processing}
                        >
                            <LogIn className="size-4" />
                            {t('auth.loginTitle')}
                        </Button>
                    </form>

                    <div className="mt-6 flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="h-px flex-1 bg-border" />
                        {t('auth.customerPrompt')}
                        <span className="h-px flex-1 bg-border" />
                    </div>
                    <Link
                        href="/portal/login"
                        className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--gold)]/40 bg-[var(--gold)]/10 px-4 py-2.5 text-sm font-medium text-[var(--gold)] transition-colors hover:bg-[var(--gold)]/20"
                    >
                        <Users className="size-4" />
                        {t('auth.customerLogin')}
                    </Link>
                </CardContent>
            </Card>
        </>
    );
}
