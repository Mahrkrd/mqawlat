import { Head, router, useForm } from '@inertiajs/react';
import { Check, Lock, Monitor, Moon, Pencil, Plus, Sun, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { FileUpload } from '@/components/file-upload';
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
import { useAppearance  } from '@/hooks/use-appearance';
import type {Appearance} from '@/hooks/use-appearance';
import { useFlashToast } from '@/hooks/use-flash-toast';
import { useNumerals } from '@/hooks/use-numerals';
import { usePermissions } from '@/hooks/use-permissions';
import type { Client } from '@/types/auth';
import type { Currency } from '@/types/models';

interface Props {
    client: Client | null;
    canEdit: boolean;
    currencies: Currency[];
}

const themes = (t: (key: string) => string): { value: Appearance; label: string; icon: typeof Sun }[] => [
    { value: 'light', label: t('settings.themeLight'), icon: Sun },
    { value: 'dark', label: t('settings.themeDark'), icon: Moon },
    { value: 'system', label: t('settings.themeSystem'), icon: Monitor },
];

export default function SettingsIndex({ client, canEdit, currencies }: Props) {
    const { t } = useTranslation();
    useFlashToast();

    const { appearance, updateAppearance } = useAppearance();
    const { fmt } = useNumerals();
    const { canWrite } = usePermissions();

    const { data, setData, post, processing, errors } = useForm({
        system_name: client?.system_name || '',
        system_icon: null as File | null,
        favicon: null as File | null,
    });

    // Currencies: one form for the "add" row, a second for whichever row is
    // being edited inline, so each keeps its own validation errors.
    const addCurrency = useForm({ name: '', rate: '' });
    const editCurrency = useForm({ name: '', rate: '' });

    const [editingId, setEditingId] = useState<number | null>(null);
    const [deleteId, setDeleteId] = useState<number | null>(null);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post('/settings', { forceFormData: true });
    }

    function handleAddCurrency(e: React.FormEvent) {
        e.preventDefault();
        addCurrency.post('/currencies', {
            preserveScroll: true,
            onSuccess: () => addCurrency.reset(),
        });
    }

    function startEdit(currency: Currency) {
        setEditingId(currency.id);
        editCurrency.setData({
            name: currency.name,
            rate: String(currency.rate),
        });
        editCurrency.clearErrors();
    }

    function cancelEdit() {
        setEditingId(null);
        editCurrency.reset();
        editCurrency.clearErrors();
    }

    function handleUpdateCurrency(id: number) {
        editCurrency.put(`/currencies/${id}`, {
            preserveScroll: true,
            onSuccess: () => cancelEdit(),
        });
    }

    function handleDeleteCurrency() {
        if (deleteId === null) {
            return;
        }

        router.delete(`/currencies/${deleteId}`, { preserveScroll: true });
        setDeleteId(null);
    }

    return (
        <>
            <Head title={t('settings.title')} />
            <div className="mx-auto max-w-2xl space-y-6">
                <PageHeader title={t('settings.title')} />

                {/* System Branding - editable by operational staff (Admin) */}
                {canEdit && (
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('settings.systemBranding')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label>{t('settings.systemName')}</Label>
                                        <Input
                                            value={data.system_name}
                                            onChange={(e) =>
                                                setData(
                                                    'system_name',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder={t('settings.systemNamePlaceholder')}
                                        />
                                        <InputError
                                            message={errors.system_name}
                                        />
                                    </div>
                                    <FileUpload
                                        name="system_icon"
                                        label={t('settings.systemIcon')}
                                        currentUrl={client?.system_icon}
                                        onChange={(file) =>
                                            setData('system_icon', file)
                                        }
                                    />
                                    <InputError message={errors.system_icon} />
                                    <FileUpload
                                        name="favicon"
                                        label={t('settings.favicon')}
                                        currentUrl={client?.favicon}
                                        onChange={(file) =>
                                            setData('favicon', file)
                                        }
                                    />
                                    <InputError message={errors.favicon} />
                                </div>

                                <div className="flex gap-2 pt-2">
                                    <Button type="submit" disabled={processing}>
                                        {t('settings.saveBranding')}
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                {/* Currencies - per-workspace reference data used by transactions & expenses */}
                <Card>
                    <CardHeader>
                        <CardTitle>{t('currencies.title')}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {canWrite && (
                            <form
                                onSubmit={handleAddCurrency}
                                className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start"
                            >
                                <div className="space-y-2">
                                    <Label>
                                        {t('currencies.currencyName')} *
                                    </Label>
                                    <Input
                                        value={addCurrency.data.name}
                                        onChange={(e) =>
                                            addCurrency.setData(
                                                'name',
                                                e.target.value,
                                            )
                                        }
                                        placeholder={t(
                                            'currencies.namePlaceholder',
                                        )}
                                        className="w-full sm:w-48"
                                    />
                                    <InputError
                                        message={addCurrency.errors.name}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>
                                        {t('currencies.exchangeRate')} *
                                    </Label>
                                    <NumericInput
                                        value={addCurrency.data.rate}
                                        onValueChange={(v) =>
                                            addCurrency.setData('rate', v)
                                        }
                                        placeholder="0.00"
                                        className="w-full sm:w-40"
                                    />
                                    <InputError
                                        message={addCurrency.errors.rate}
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    disabled={addCurrency.processing}
                                    className="sm:mt-8"
                                >
                                    <Plus className="h-4 w-4" />
                                    {t('common.add')}
                                </Button>
                            </form>
                        )}

                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>{t('common.name')}</TableHead>
                                    <TableHead>
                                        {t('currencies.exchangeRate')}
                                    </TableHead>
                                    {canWrite && (
                                        <TableHead>
                                            {t('common.actions')}
                                        </TableHead>
                                    )}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {currencies.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={canWrite ? 3 : 2}
                                            className="text-center text-muted-foreground"
                                        >
                                            {t('currencies.noCurrencies')}
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    currencies.map((currency) =>
                                        editingId === currency.id ? (
                                            <TableRow key={currency.id}>
                                                <TableCell>
                                                    {/* USD/IQD names are fixed by the system; only the rate may change. */}
                                                    <Input
                                                        value={
                                                            editCurrency.data
                                                                .name
                                                        }
                                                        onChange={(e) =>
                                                            editCurrency.setData(
                                                                'name',
                                                                e.target.value,
                                                            )
                                                        }
                                                        readOnly={
                                                            currency.is_system
                                                        }
                                                        disabled={
                                                            currency.is_system
                                                        }
                                                        className="w-full sm:w-40"
                                                    />
                                                    <InputError
                                                        message={
                                                            editCurrency.errors
                                                                .name
                                                        }
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    <NumericInput
                                                        value={
                                                            editCurrency.data
                                                                .rate
                                                        }
                                                        onValueChange={(v) =>
                                                            editCurrency.setData(
                                                                'rate',
                                                                v,
                                                            )
                                                        }
                                                        className="w-full sm:w-32"
                                                    />
                                                    <InputError
                                                        message={
                                                            editCurrency.errors
                                                                .rate
                                                        }
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex gap-1">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            disabled={
                                                                editCurrency.processing
                                                            }
                                                            onClick={() =>
                                                                handleUpdateCurrency(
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
                                            </TableRow>
                                        ) : (
                                            <TableRow key={currency.id}>
                                                <TableCell className="font-medium">
                                                    <span className="flex items-center gap-2">
                                                        {currency.name}
                                                        {currency.is_system && (
                                                            <span
                                                                title={t(
                                                                    'currencies.systemHint',
                                                                )}
                                                                className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs font-normal text-muted-foreground"
                                                            >
                                                                <Lock className="h-3 w-3" />
                                                                {t(
                                                                    'currencies.system',
                                                                )}
                                                            </span>
                                                        )}
                                                    </span>
                                                </TableCell>
                                                <TableCell>
                                                    {fmt(currency.rate)}
                                                </TableCell>
                                                {canWrite && (
                                                    <TableCell>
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
                                                            {/* USD/IQD must always exist, so they have no delete action. */}
                                                            {!currency.is_system && (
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
                                                            )}
                                                        </div>
                                                    </TableCell>
                                                )}
                                            </TableRow>
                                        ),
                                    )
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                {/* Theme Toggle */}
                <Card>
                    <CardHeader>
                        <CardTitle>{t('settings.appearance')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-3">
                            {themes(t).map(({ value, label, icon: Icon }) => (
                                <button
                                    key={value}
                                    type="button"
                                    onClick={() => updateAppearance(value)}
                                    className={`flex flex-1 flex-col items-center gap-2 rounded-lg border-2 p-4 transition-colors ${
                                        appearance === value
                                            ? 'border-primary bg-primary/5'
                                            : 'border-border hover:border-primary/40'
                                    }`}
                                >
                                    <Icon className="h-6 w-6" />
                                    <span className="text-sm font-medium">
                                        {label}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <ConfirmDialog
                open={deleteId !== null}
                onConfirm={handleDeleteCurrency}
                onCancel={() => setDeleteId(null)}
                title={t('currencies.delete')}
                description={t('currencies.deleteConfirm')}
            />

            <Toaster position="top-left" />
        </>
    );
}

SettingsIndex.layout = {
    breadcrumbs: [{ title: 'settings.title', href: '/settings' }],
};
