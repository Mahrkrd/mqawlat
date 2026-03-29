import { Link, usePage } from '@inertiajs/react';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { useEffect } from 'react';

export default function CustomerPortalLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { auth, flash } = usePage<{
        auth: { customer: { name: string } };
        flash: { success?: string; error?: string };
    }>().props;

    useEffect(() => {
        if (flash?.success) toast.success(flash.success);
        if (flash?.error) toast.error(flash.error);
    }, [flash]);

    return (
        <div className="min-h-screen bg-background" dir="rtl">
            <header className="border-b bg-card">
                <div className="container mx-auto flex items-center justify-between px-4 py-3">
                    <h1 className="text-lg font-bold">
                        بوابة العملاء - Dilwar
                    </h1>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground">
                            {auth?.customer?.name}
                        </span>
                        <Link href="/portal/logout" method="post" as="button">
                            <Button variant="ghost" size="sm">
                                <LogOut className="ml-2 h-4 w-4" />
                                تسجيل الخروج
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
