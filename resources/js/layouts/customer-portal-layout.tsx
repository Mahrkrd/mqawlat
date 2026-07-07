import { Link, usePage } from '@inertiajs/react';
<<<<<<< HEAD
import { useTranslation } from 'react-i18next';
import { LogOut, Eye } from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { LanguageSwitcher } from '@/components/language-switcher';
=======
import { LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
<<<<<<< HEAD
import { LanguageSwitcher } from '@/components/language-switcher';
=======
>>>>>>> a9fd9ad4fb5ca635f04f854c690c32e9cea5d3b1
>>>>>>> 54cbb58fa48ab20ac487408173ebe8467362e35b
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import { useAutoRefresh } from '@/hooks/use-auto-refresh';
import { useFlashToast } from '@/hooks/use-flash-toast';
import { useSyncLocale } from '@/hooks/use-sync-locale';

export default function CustomerPortalLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { t } = useTranslation();
    const { auth, clientSettings } = usePage<{
        auth: { customer: { name: string } };
<<<<<<< HEAD
        clientSettings?: {
            system_name: string | null;
            system_icon: string | null;
        };
=======
        clientSettings: { system_name: string | null } | null;
>>>>>>> a9fd9ad4fb5ca635f04f854c690c32e9cea5d3b1
    }>().props;

    useSyncLocale();
    useFlashToast();
    useAutoRefresh();

    const systemName =
        clientSettings?.system_name || t('customerPortal.title');
    const customerName = auth?.customer?.name ?? '';
    const initial = customerName.trim().charAt(0).toUpperCase() || '?';

    return (
        <div className="min-h-screen bg-background">
<<<<<<< HEAD
            <header className="sticky top-0 z-40 border-b border-border/60 bg-card/70 backdrop-blur-xl">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
                    <div className="flex min-w-0 items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[var(--gold)] to-[color-mix(in_oklch,var(--gold)_55%,var(--primary))] text-black shadow-lg shadow-[var(--gold)]/25 ring-1 ring-white/15">
                            {clientSettings?.system_icon ? (
                                <img
                                    src={`/storage/${clientSettings.system_icon}`}
                                    alt=""
                                    className="size-10 object-cover"
                                />
                            ) : (
                                <AppLogoIcon className="size-5 fill-current" />
                            )}
                        </div>
                        <div className="min-w-0 leading-tight">
                            <p className="truncate text-sm font-bold tracking-tight">
                                {systemName}
                            </p>
                            <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Eye className="size-3" />
                                {t('customerPortal.title')}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-1 sm:gap-2">
                        <LanguageSwitcher />
                        <div className="hidden items-center gap-2 rounded-full border border-border/60 bg-background/60 py-1 pe-3 ps-1 sm:flex">
                            <span className="flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[color-mix(in_oklch,var(--primary)_60%,black)] text-xs font-bold text-primary-foreground">
                                {initial}
                            </span>
                            <span className="max-w-[10rem] truncate text-sm font-medium">
                                {customerName}
                            </span>
                        </div>
=======
            <header className="border-b bg-card">
                <div className="container mx-auto flex items-center justify-between px-4 py-3">
                    <h1 className="text-lg font-bold">
                        {clientSettings?.system_name
                            ? `${t('customerPortal.title')} - ${clientSettings.system_name}`
                            : t('customerPortal.title')}
                    </h1>
                    <div className="flex items-center gap-2 sm:gap-4">
                        <LanguageSwitcher />
                        <span className="text-sm text-muted-foreground">
                            {auth?.customer?.name}
                        </span>
>>>>>>> a9fd9ad4fb5ca635f04f854c690c32e9cea5d3b1
                        <Link href="/portal/logout" method="post" as="button">
                            <Button variant="ghost" size="sm" className="gap-2">
                                <LogOut className="size-4" />
                                <span className="hidden sm:inline">
                                    {t('common.logout')}
                                </span>
                            </Button>
                        </Link>
                    </div>
                </div>
            </header>
            <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
            <Toaster position="top-left" />
        </div>
    );
}
