import { usePage } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    const { clientSettings } = usePage<{
        clientSettings?: {
            system_name: string | null;
            system_icon: string | null;
        };
    }>().props;

    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center overflow-hidden rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                {clientSettings?.system_icon ? (
                    <img
                        src={`/storage/${clientSettings.system_icon}`}
                        alt="Logo"
                        className="size-8 object-cover"
                    />
                ) : (
                    <AppLogoIcon className="size-5 fill-current text-sidebar-primary-foreground" />
                )}
            </div>
            <div className="mr-1 grid flex-1 text-right text-sm">
                <span className="mb-0.5 truncate leading-tight font-semibold">
                    {clientSettings?.system_name || 'Dilwar'}
                </span>
            </div>
        </>
    );
}
