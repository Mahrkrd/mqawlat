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
    '/reports': 'text-violet-400',
    '/expense-categories': 'text-orange-400',
    '/currencies': 'text-teal-400',
    '/users': 'text-indigo-400',
    '/settings': 'text-slate-300',
};

export function NavMain({ items = [] }: { items: NavItem[] }) {
    const { isCurrentUrl } = useCurrentUrl();

    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarMenu className="gap-1.5">
                {items.map((item) => {
                    const active = isCurrentUrl(item.href);
                    const hrefKey =
                        typeof item.href === 'string' ? item.href : '';
                    return (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                asChild
                                isActive={active}
                                tooltip={{ children: item.title }}
                                className="data-[active=true]:shadow-sm"
                            >
                                <Link href={item.href} prefetch>
                                    {item.icon && (
                                        <item.icon
                                            className={cn(
                                                iconColors[hrefKey] ??
                                                    'text-sidebar-foreground',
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
