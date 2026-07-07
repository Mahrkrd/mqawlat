import { Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { LanguageSwitcher } from '@/components/language-switcher';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="relative flex min-h-svh flex-col items-center justify-center gap-6 overflow-hidden bg-background p-6 md:p-10">
            {/* Language switcher — lets visitors pick their language before signing in */}
            <div className="absolute top-4 end-4 z-10">
                <LanguageSwitcher />
            </div>
            {/* Aurora glow blobs */}
            <div
                aria-hidden
                className="pointer-events-none absolute -top-1/3 -right-1/4 -z-10 size-[45rem] rounded-full bg-primary/25 blur-[120px]"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute -bottom-1/3 -left-1/4 -z-10 size-[40rem] rounded-full bg-[var(--gold)]/15 blur-[120px]"
            />
            {/* Subtle grid pattern */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.4] [background-image:linear-gradient(to_right,color-mix(in_oklch,var(--foreground)_6%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--foreground)_6%,transparent)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(60%_50%_at_50%_40%,black,transparent)]"
            />
            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col items-center gap-4">
                        <Link
                            href="/"
                            className="group flex flex-col items-center gap-3 font-medium"
                        >
                            <div className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[color-mix(in_oklch,var(--primary)_55%,var(--gold))] text-primary-foreground shadow-xl shadow-primary/30 ring-1 ring-white/20 transition-transform group-hover:scale-105">
                                <AppLogoIcon className="size-8 fill-current text-primary-foreground" />
                            </div>
                            <span className="sr-only">{title}</span>
                        </Link>

                        {(title || description) && (
                            <div className="space-y-2 text-center">
                                <h1 className="text-xl font-bold tracking-tight">
                                    {title}
                                </h1>
                                <p className="text-center text-sm text-muted-foreground">
                                    {description}
                                </p>
                            </div>
                        )}
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
