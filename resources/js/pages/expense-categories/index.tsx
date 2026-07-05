import { Head, router } from '@inertiajs/react';
import { Plus, Pencil, Trash2, Check, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { ConfirmDialog } from '@/components/confirm-dialog';
import InputError from '@/components/input-error';
import { PageHeader } from '@/components/page-header';
import { Pagination } from '@/components/pagination';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Toaster } from '@/components/ui/sonner';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { useFlashToast } from '@/hooks/use-flash-toast';
import { usePermissions } from '@/hooks/use-permissions';
import type { PaginatedData, ExpenseCategory } from '@/types/models';

interface Props {
    categories: PaginatedData<ExpenseCategory>;
}

export default function ExpenseCategoriesIndex({ categories }: Props) {
    const { t } = useTranslation();
    const { canWrite } = usePermissions();
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editName, setEditName] = useState('');
    const [createError, setCreateError] = useState<string | undefined>();
    const [creating, setCreating] = useState(false);

    useFlashToast();

    function handleCreate(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        // Read straight from the DOM so the typed value is always captured,
        // independent of any React state binding.
        const form = e.currentTarget;
        const name = String(new FormData(form).get('name') ?? '').trim();

        if (!name) {
            setCreateError(t('expenseCategories.nameRequired'));

            return;
        }

        setCreateError(undefined);
        router.post(
            '/expense-categories',
            { name },
            {
                preserveScroll: true,
                onStart: () => setCreating(true),
                onFinish: () => setCreating(false),
                onSuccess: () => form.reset(),
                onError: (errors) => setCreateError(errors.name),
            },
        );
    }

    function handleStartEdit(category: ExpenseCategory) {
        setEditingId(category.id);
        setEditName(category.name);
    }

    function handleCancelEdit() {
        setEditingId(null);
        setEditName('');
    }

    function handleUpdate(id: number) {
        router.put(
            `/expense-categories/${id}`,
            { name: editName },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setEditingId(null);
                    setEditName('');
                },
                onError: (errors) => {
                    if (errors.name) {
                        toast.error(errors.name);
                    }
                },
            },
        );
    }

    function handleDelete() {
        if (deleteId) {
            router.delete(`/expense-categories/${deleteId}`, {
                preserveScroll: true,
            });
            setDeleteId(null);
        }
    }

    return (
        <>
            <Head title={t('expenseCategories.title')} />
            <div className="space-y-4">
                <PageHeader title={t('expenseCategories.title')} />

                {canWrite && (
                    <>
                        <form
                            onSubmit={handleCreate}
                            className="flex max-w-md flex-col gap-2 sm:flex-row"
                        >
                            <Input
                                name="name"
                                placeholder={t('expenseCategories.placeholder')}
                                autoFocus
                            />
                            <Button type="submit" disabled={creating}>
                                <Plus className="me-2 h-4 w-4" />
                                {t('common.add')}
                            </Button>
                        </form>
                        <InputError message={createError} />
                    </>
                )}

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>{t('common.id')}</TableHead>
                            <TableHead>{t('common.name')}</TableHead>
                            <TableHead>{t('common.actions')}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {categories.data.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={3}
                                    className="text-center text-muted-foreground"
                                >
                                    {t('expenseCategories.noCategories')}
                                </TableCell>
                            </TableRow>
                        ) : (
                            categories.data.map((category) => (
                                <TableRow key={category.id}>
                                    <TableCell className="font-medium">
                                        {category.id}
                                    </TableCell>
                                    <TableCell>
                                        {editingId === category.id ? (
                                            <Input
                                                value={editName}
                                                onChange={(e) =>
                                                    setEditName(e.target.value)
                                                }
                                                className="max-w-xs"
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') {
                                                        e.preventDefault();
                                                        handleUpdate(
                                                            category.id,
                                                        );
                                                    }

                                                    if (e.key === 'Escape') {
                                                        handleCancelEdit();
                                                    }
                                                }}
                                                autoFocus
                                            />
                                        ) : (
                                            category.name
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        {canWrite && (
                                            <div className="flex gap-1">
                                                {editingId === category.id ? (
                                                    <>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() =>
                                                                handleUpdate(
                                                                    category.id,
                                                                )
                                                            }
                                                        >
                                                            <Check className="h-4 w-4 text-green-600" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={
                                                                handleCancelEdit
                                                            }
                                                        >
                                                            <X className="h-4 w-4" />
                                                        </Button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() =>
                                                                handleStartEdit(
                                                                    category,
                                                                )
                                                            }
                                                        >
                                                            <Pencil className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() =>
                                                                setDeleteId(
                                                                    category.id,
                                                                )
                                                            }
                                                        >
                                                            <Trash2 className="h-4 w-4 text-destructive" />
                                                        </Button>
                                                    </>
                                                )}
                                            </div>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>

                <Pagination links={categories.links} />

                <ConfirmDialog
                    open={deleteId !== null}
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteId(null)}
                    title={t('expenseCategories.delete')}
                    description={t('expenseCategories.deleteConfirm')}
                />
            </div>
            <Toaster position="top-left" />
        </>
    );
}
