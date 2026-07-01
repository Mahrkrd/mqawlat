import type { ReactNode } from 'react';

/**
 * Consistent page title row: a colorful blue→gold accent bar, the title, and
 * an optional actions slot. Stacks vertically on mobile and sits inline from
 * the `sm` breakpoint up, so it never overflows on small screens.
 */
export function PageHeader({
    title,
    actions,
}: {
    title: string;
    actions?: ReactNode;
}) {
    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="flex items-center gap-2.5 text-xl font-bold tracking-tight sm:text-2xl">
                <span
                    aria-hidden
                    className="inline-block h-7 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-primary to-[var(--gold)]"
                />
                <span className="truncate">{title}</span>
            </h1>
            {actions && (
                <div className="flex flex-wrap items-center gap-2">{actions}</div>
            )}
        </div>
    );
}

/**
 * Responsive filter/search bar. Columns stack on mobile and wrap into a row on
 * larger screens, preventing horizontal overflow of inputs and selects.
 */
export function FilterBar({
    onSubmit,
    children,
}: {
    onSubmit: (e: React.FormEvent) => void;
    children: ReactNode;
}) {
    return (
        <form
            onSubmit={onSubmit}
            className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center"
        >
            {children}
        </form>
    );
}
