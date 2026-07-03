import { usePage } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import type { Auth } from '@/types/auth';

export default function AppLogo() {
    const { clientSettings, auth } = usePage<{
        auth: Auth;
        clientSettings?: {
            system_name: string | null;
            system_icon: string | null;
        };
    }>().props;

    return (
        <>
            <div className="flex aspect-square size-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-sidebar-primary to-[color-mix(in_oklch,var(--sidebar-primary)_60%,var(--primary))] text-sidebar-primary-foreground shadow-lg shadow-sidebar-primary/30 ring-1 ring-white/15">
                {clientSettings?.system_icon ? (
                    <img
                        src={`/storage/${clientSettings.system_icon}`}
                        alt="Logo"
                        className="size-9 object-cover"
                    />
                ) : (
                    <AppLogoIcon className="size-5 fill-current text-sidebar-primary-foreground" />
                )}
            </div>
            <div className="mr-1 grid flex-1 text-right text-sm">
                <span className="mb-0.5 truncate text-base leading-tight font-bold tracking-tight">
                    {clientSettings?.system_name || auth?.user?.name || 'System'}
                </span>
            </div>
        </>
    );
}
