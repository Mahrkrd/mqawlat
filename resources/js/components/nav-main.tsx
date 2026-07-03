import { Link } from '@inertiajs/react';
import {
    SidebarGroup,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/types';

/** A distinct accent color per module, so icons pop on the navy sidebar. */
const iconColors: Record<string, string> = {
    '/': 'text-blue-400',
    '/customers': 'text-cyan-400',
    '/invoices': 'text-amber-400',
    '/expenses': 'text-rose-400',
    '/transactions': 'text-emerald-400',
    '/reports': 'text-yellow-400',
    '/expense-categories': 'text-orange-400',
    '/currencies': 'text-teal-400',
    '/users': 'text-sky-400',
    '/settings': 'text-slate-300',
};

export function NavMain({ items = [] }: { items: NavItem[] }) {
    const { isCurrentOrParentUrl } = useCurrentUrl();

    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarMenu className="gap-1.5">
                {items.map((item) => {
                    const active = isCurrentOrParentUrl(item.href);
                    const hrefKey =
                        typeof item.href === 'string' ? item.href : '';
                    return (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                asChild
                                isActive={active}
                                tooltip={{ children: item.title }}
                                className={cn(
                                    'relative h-10 font-medium transition-colors',
                                    'data-[active=true]:bg-gradient-to-r data-[active=true]:from-sidebar-primary/25 data-[active=true]:to-transparent data-[active=true]:text-white data-[active=true]:shadow-sm',
                                    'data-[active=true]:before:absolute data-[active=true]:before:inset-y-1.5 data-[active=true]:before:start-0 data-[active=true]:before:w-1 data-[active=true]:before:rounded-full data-[active=true]:before:bg-sidebar-primary',
                                )}
                            >
                                <Link href={item.href} prefetch>
                                    {item.icon && (
                                        <item.icon
                                            className={cn(
                                                'transition-transform group-hover/menu-item:scale-110',
                                                active
                                                    ? 'text-sidebar-primary'
                                                    : (iconColors[hrefKey] ??
                                                          'text-sidebar-foreground'),
                                            )}
                                        />
                                    )}
                                    <span>{item.title}</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    );
}
