import { Link } from '@inertiajs/react';
import {
    LayoutGrid,
    Users,
    FileText,
    Receipt,
    BarChart3,
    Settings,
    Wallet,
    CircleDollarSign,
    FolderOpen,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import AppLogo from '@/components/app-logo';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { usePermissions } from '@/hooks/use-permissions';
import { isRtlLanguage } from '@/lib/i18n';
import type { NavItem } from '@/types';

export function AppSidebar() {
    const { t, i18n } = useTranslation();
    const { isSuperAdmin } = usePermissions();
    const isRtl = isRtlLanguage((i18n.language || 'ar').split('-')[0]);

    // The Super Admin is a read-only observer over every workspace: it sees all
    // the business pages plus Users, but not Settings (which belong to a single
    // workspace it doesn't own). Regular staff get the business nav, no Users.
    const businessNavItems: NavItem[] = [
        { title: t('common.dashboard'), href: '/', icon: LayoutGrid },
        { title: t('common.customers'), href: '/customers', icon: Users },
        { title: t('common.invoices'), href: '/invoices', icon: FileText },
        { title: t('common.expenses'), href: '/expenses', icon: Receipt },
        { title: t('common.transactions'), href: '/transactions', icon: Wallet },
        { title: t('common.reports'), href: '/reports', icon: BarChart3 },
        {
            title: t('common.expenseCategories'),
            href: '/expense-categories',
            icon: FolderOpen,
        },
        {
            title: t('common.currencies'),
            href: '/currencies',
            icon: CircleDollarSign,
        },
    ];

    const mainNavItems: NavItem[] = isSuperAdmin
        ? [
              ...businessNavItems,
              { title: t('common.users'), href: '/users', icon: Users },
          ]
        : [
              ...businessNavItems,
              { title: t('common.settings'), href: '/settings', icon: Settings },
          ];

    return (
        <Sidebar collapsible="icon" variant="inset" side={isRtl ? 'right' : 'left'}>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
