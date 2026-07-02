import { Head, useForm, router } from '@inertiajs/react';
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
import type { PaginatedData, ExpenseCategory } from '@/types/models';

interface Props {
    categories: PaginatedData<ExpenseCategory>;
}

export default function ExpenseCategoriesIndex({ categories }: Props) {
    const { t } = useTranslation();
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editName, setEditName] = useState('');

    useFlashToast();

    const createForm = useForm({ name: '' });

    function handleCreate(e: React.FormEvent) {
        e.preventDefault();
        createForm.post('/expense-categories', {
            preserveScroll: true,
            onSuccess: () => createForm.reset(),
        });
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

                <form
                    onSubmit={handleCreate}
                    className="flex max-w-md flex-col gap-2 sm:flex-row"
                >
                    <Input
                        placeholder={t('expenseCategories.placeholder')}
                        value={createForm.data.name}
                        onChange={(e) =>
                            createForm.setData('name', e.target.value)
                        }
                    />
                    <Button type="submit" disabled={createForm.processing}>
                        <Plus className="me-2 h-4 w-4" />
                        {t('common.add')}
                    </Button>
                </form>
                <InputError message={createForm.errors.name} />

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
