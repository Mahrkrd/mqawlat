import AuthLayoutTemplate from '@/layouts/auth/auth-simple-layout';
import { useSyncLocale } from '@/hooks/use-sync-locale';

export default function AuthLayout({
    title = '',
    description = '',
    children,
}: {
    title?: string;
    description?: string;
    children: React.ReactNode;
}) {
    useSyncLocale();

    return (
        <AuthLayoutTemplate title={title} description={description}>
            {children}
        </AuthLayoutTemplate>
    );
}
