import { Link, usePage } from '@inertiajs/react';
import { LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '@/components/language-switcher';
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
        clientSettings: { system_name: string | null } | null;
    }>().props;

    useSyncLocale();
    useFlashToast();
    useAutoRefresh();

    return (
        <div className="min-h-screen bg-background">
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
                        <Link href="/portal/logout" method="post" as="button">
                            <Button variant="ghost" size="sm">
                                <LogOut className="ml-2 h-4 w-4" />
                                {t('common.logout')}
                            </Button>
                        </Link>
                    </div>
                </div>
            </header>
            <main className="container mx-auto px-4 py-6">{children}</main>
            <Toaster position="top-left" />
        </div>
    );
}
