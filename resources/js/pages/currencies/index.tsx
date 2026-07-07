import { Head, router, useForm } from '@inertiajs/react';
import { Plus, Pencil, Trash2, Check, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ConfirmDialog } from '@/components/confirm-dialog';
import InputError from '@/components/input-error';
import { NumericInput } from '@/components/numeric-input';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
import { useNumerals } from '@/hooks/use-numerals';
import { usePermissions } from '@/hooks/use-permissions';
import type { PaginatedData, Currency } from '@/types/models';

interface Props {
    currencies: PaginatedData<Currency>;
}

export default function CurrenciesIndex({ currencies }: Props) {
    const { t } = useTranslation();
    const { fmt } = useNumerals();
    const { canWrite } = usePermissions();
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editName, setEditName] = useState('');
    const [editRate, setEditRate] = useState('');

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        rate: '',
    });

    useFlashToast();

    function handleCreate(e: React.FormEvent) {
        e.preventDefault();
        post('/currencies', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    }

    function startEdit(currency: Currency) {
        setEditingId(currency.id);
        setEditName(currency.name);
        setEditRate(String(currency.rate));
    }

    function cancelEdit() {
        setEditingId(null);
        setEditName('');
        setEditRate('');
    }

    function handleUpdate(id: number) {
        router.put(
            `/currencies/${id}`,
            {
                name: editName,
                rate: editRate,
            },
            {
                preserveScroll: true,
                onSuccess: () => cancelEdit(),
            },
        );
    }

    function handleDelete() {
        if (deleteId) {
            router.delete(`/currencies/${deleteId}`, { preserveScroll: true });
            setDeleteId(null);
        }
    }

    return (
        <>
            <Head title={t('currencies.title')} />
            <div className="space-y-4">
                <PageHeader title={t('currencies.title')} />

                {canWrite && (
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('currencies.addNew')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form
                                onSubmit={handleCreate}
                                className="flex flex-col gap-3 sm:flex-row sm:items-end sm:flex-wrap"
                            >
                                <div className="space-y-2">
                                    <Label>
                                        {t('currencies.currencyName')} *
                                    </Label>
                                    <Input
                                        value={data.name}
                                        onChange={(e) =>
                                            setData('name', e.target.value)
                                        }
                                        placeholder={t(
                                            'currencies.namePlaceholder',
                                        )}
                                        className="w-full sm:w-48"
                                    />
                                    <InputError message={errors.name} />
                                </div>
                                <div className="space-y-2">
                                    <Label>
                                        {t('currencies.exchangeRate')} *
                                    </Label>
                                    <NumericInput
                                        value={data.rate}
                                        onValueChange={(v) => setData('rate', v)}
                                        placeholder="0.00"
                                        className="w-full sm:w-40"
                                    />
                                    <InputError message={errors.rate} />
                                </div>
                                <Button type="submit" disabled={processing}>
                                    <Plus className="ml-2 h-4 w-4" />
                                    {t('common.add')}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                )}

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>{t('common.name')}</TableHead>
                            <TableHead>{t('currencies.exchangeRate')}</TableHead>
                            <TableHead>{t('common.actions')}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {currencies.data.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={3}
                                    className="text-center text-muted-foreground"
                                >
                                    {t('currencies.noCurrencies')}
                                </TableCell>
                            </TableRow>
                        ) : (
                            currencies.data.map((currency) => (
                                <TableRow key={currency.id}>
                                    {editingId === currency.id ? (
                                        <>
                                            <TableCell>
                                                <Input
                                                    value={editName}
                                                    onChange={(e) =>
                                                        setEditName(
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="w-40"
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <NumericInput
                                                    value={editRate}
                                                    onValueChange={setEditRate}
                                                    className="w-32"
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex gap-1">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() =>
                                                            handleUpdate(
                                                                currency.id,
                                                            )
                                                        }
                                                    >
                                                        <Check className="h-4 w-4 text-green-600" />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={cancelEdit}
                                                    >
                                                        <X className="h-4 w-4 text-muted-foreground" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </>
                                    ) : (
                                        <>
                                            <TableCell className="font-medium">
                                                {currency.name}
                                            </TableCell>
                                            <TableCell>
                                                {fmt(currency.rate)}
                                            </TableCell>
                                            <TableCell>
                                                {canWrite && (
                                                    <div className="flex gap-1">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() =>
                                                                startEdit(
                                                                    currency,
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
                                                                    currency.id,
                                                                )
                                                            }
                                                        >
                                                            <Trash2 className="h-4 w-4 text-destructive" />
                                                        </Button>
                                                    </div>
                                                )}
                                            </TableCell>
                                        </>
                                    )}
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>

                <ConfirmDialog
                    open={deleteId !== null}
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteId(null)}
                    title={t('currencies.delete')}
                    description={t('currencies.deleteConfirm')}
                />
            </div>
            <Toaster position="top-left" />
        </>
    );
}

CurrenciesIndex.layout = {
    breadcrumbs: [{ title: 'currencies.title', href: '/currencies' }],
};
