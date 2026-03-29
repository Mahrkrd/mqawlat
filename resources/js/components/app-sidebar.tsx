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
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    { title: 'لوحة التحكم', href: '/', icon: LayoutGrid },
    { title: 'العملاء', href: '/customers', icon: Users },
    { title: 'الفواتير', href: '/invoices', icon: FileText },
    { title: 'المصاريف', href: '/expenses', icon: Receipt },
    { title: 'المعاملات', href: '/transactions', icon: Wallet },
    { title: 'التقارير', href: '/reports', icon: BarChart3 },
    { title: 'فئات المصاريف', href: '/expense-categories', icon: FolderOpen },
    { title: 'العملات', href: '/currencies', icon: CircleDollarSign },
    { title: 'المستخدمون', href: '/users', icon: Users },
    { title: 'الإعدادات', href: '/settings', icon: Settings },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset" side="right">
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
