import { Head, Link, router, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Pagination } from '@/components/pagination';
import { PageHeader } from '@/components/page-header';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { Toaster } from '@/components/ui/sonner';
import { useFlashToast } from '@/hooks/use-flash-toast';
import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import type { PaginatedData } from '@/types/models';
import type { User } from '@/types/auth';

interface Props {
    users: PaginatedData<User>;
}

export default function UsersIndex({ users }: Props) {
    const { t, i18n } = useTranslation();
    const { auth } = usePage().props;
    const currentUserId = auth.user?.id;
    const [deleteId, setDeleteId] = useState<number | null>(null);

    useFlashToast();

    function handleDelete() {
        if (deleteId) {
            router.delete(`/users/${deleteId}`, { preserveScroll: true });
            setDeleteId(null);
        }
    }

    const dateLocale = i18n.language?.startsWith('en') ? 'en' : 'ar';

    return (
        <>
            <Head title={t('users.title')} />
            <div className="space-y-4">
                <PageHeader
                    title={t('users.title')}
                    actions={
                        <Button asChild>
                            <Link href="/users/create">
                                <Plus className="me-2 h-4 w-4" />
                                {t('users.add')}
                            </Link>
                        </Button>
                    }
                />

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>{t('common.name')}</TableHead>
                            <TableHead>{t('common.email')}</TableHead>
                            <TableHead>{t('common.role')}</TableHead>
                            <TableHead>{t('common.createdAt')}</TableHead>
                            <TableHead>{t('common.actions')}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.data.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={5}
                                    className="text-center text-muted-foreground"
                                >
                                    {t('users.noUsers')}
                                </TableCell>
                            </TableRow>
                        ) : (
                            users.data.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Avatar className="h-8 w-8">
                                                {user.avatar && (
                                                    <AvatarImage
                                                        src={`/storage/${user.avatar}`}
                                                        alt={user.name}
                                                    />
                                                )}
                                                <AvatarFallback>
                                                    {user.name.charAt(0)}
                                                </AvatarFallback>
                                            </Avatar>
                                            <span className="font-medium">
                                                {user.name}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>
                                        {user.permission === 'admin'
                                            ? t('users.admin')
                                            : t('users.user')}
                                    </TableCell>
                                    <TableCell>
                                        {new Date(
                                            user.created_at,
                                        ).toLocaleDateString(dateLocale)}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex gap-1">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                asChild
                                            >
                                                <Link
                                                    href={`/users/${user.id}/edit`}
                                                >
                                                    <Pencil className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                            {user.id !== currentUserId && (
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() =>
                                                        setDeleteId(user.id)
                                                    }
                                                >
                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                </Button>
                                            )}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>

                <Pagination links={users.links} />

                <ConfirmDialog
                    open={deleteId !== null}
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteId(null)}
                    title={t('users.delete')}
                    description={t('users.deleteConfirm')}
                />
            </div>
            <Toaster position="top-left" />
        </>
    );
}

UsersIndex.layout = {
    breadcrumbs: [{ title: 'Users', href: '/users' }],
};
