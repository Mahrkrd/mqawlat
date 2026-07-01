import { Head, useForm, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import InputError from '@/components/input-error';
import { FileUpload } from '@/components/file-upload';
import { PageHeader } from '@/components/page-header';
import type { Expense, ExpenseCategory, Currency } from '@/types/models';

interface Props {
    expense: Expense;
    categories: ExpenseCategory[];
    customers: { id: number; name: string }[];
    currencies: Currency[];
}

export default function ExpenseEdit({
    expense,
    categories,
    customers,
    currencies,
}: Props) {
    const { t } = useTranslation();
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        customer_id: String(expense.customer_id || ''),
        category_id: String(expense.category_id || ''),
        currency_id: String(expense.currency_id || ''),
        amount: String(expense.amount || ''),
        date: expense.date || '',
        title: expense.title || '',
        note: expense.note || '',
        photo: null as File | null,
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post(`/expenses/${expense.id}`, { forceFormData: true });
    }

    return (
        <>
            <Head title={t('expenses.edit')} />
            <div className="mx-auto max-w-2xl space-y-4">
                <PageHeader title={t('expenses.edit')} />
                <Card>
                    <CardHeader>
                        <CardTitle>{t('expenses.expenseInfo')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label>{t('common.customer')}</Label>
                                    <Select
                                        value={data.customer_id}
                                        onValueChange={(v) =>
                                            setData('customer_id', v)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder={t('common.selectCustomer')} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {customers.map((c) => (
                                                <SelectItem
                                                    key={c.id}
                                                    value={String(c.id)}
                                                >
                                                    {c.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.customer_id} />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.category')} *</Label>
                                    <Select
                                        value={data.category_id}
                                        onValueChange={(v) =>
                                            setData('category_id', v)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder={t('expenses.selectCategory')} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map((c) => (
                                                <SelectItem
                                                    key={c.id}
                                                    value={String(c.id)}
                                                >
                                                    {c.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.category_id} />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.currency')} *</Label>
                                    <Select
                                        value={data.currency_id}
                                        onValueChange={(v) =>
                                            setData('currency_id', v)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder={t('common.selectCurrency')} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {currencies.map((c) => (
                                                <SelectItem
                                                    key={c.id}
                                                    value={String(c.id)}
                                                >
                                                    {c.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.currency_id} />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.amount')} *</Label>
                                    <Input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.amount}
                                        onChange={(e) =>
                                            setData('amount', e.target.value)
                                        }
                                    />
                                    <InputError message={errors.amount} />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.date')}</Label>
                                    <Input
                                        type="date"
                                        value={data.date}
                                        onChange={(e) =>
                                            setData('date', e.target.value)
                                        }
                                    />
                                    <InputError message={errors.date} />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.description')}</Label>
                                    <Input
                                        value={data.title}
                                        onChange={(e) =>
                                            setData('title', e.target.value)
                                        }
                                        placeholder={t('expenses.titlePlaceholder')}
                                    />
                                    <InputError message={errors.title} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>{t('common.note')}</Label>
                                <Textarea
                                    value={data.note}
                                    onChange={(e) =>
                                        setData('note', e.target.value)
                                    }
                                    placeholder={t('common.notePlaceholder')}
                                    rows={3}
                                />
                                <InputError message={errors.note} />
                            </div>
                            <div className="space-y-2">
                                <FileUpload
                                    name="photo"
                                    label={t('expenses.expensePhoto')}
                                    accept="image/*"
                                    currentUrl={expense.photo}
                                    onChange={(file) => setData('photo', file)}
                                />
                                <InputError message={errors.photo} />
                            </div>
                            <div className="flex gap-2">
                                <Button type="submit" disabled={processing}>
                                    {t('common.update')}
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href="/expenses">
                                        {t('common.cancel')}
                                    </Link>
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
