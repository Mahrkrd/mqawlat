import { Head, useForm, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import InputError from '@/components/input-error';
import { NumericInput } from '@/components/numeric-input';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { getCurrencyLabel } from '@/lib/currency';
import { getTransactionTypeLabel } from '@/lib/transaction-types';
import type { Transaction, TransactionType, Currency } from '@/types/models';

interface Props {
    transaction: Transaction;
    customers: { id: number; name: string }[];
    transactionTypes: TransactionType[];
    currencies: Currency[];
    invoices: { id: number; ref: string }[];
}

export default function TransactionEdit({
    transaction,
    customers,
    transactionTypes,
    currencies,
    invoices,
}: Props) {
    const { t } = useTranslation();
    const { data, setData, put, processing, errors } = useForm({
        customer_id: String(transaction.customer_id || ''),
        transaction_type_id: String(transaction.transaction_type_id || ''),
        currency_id: String(transaction.currency_id || ''),
        amount: String(transaction.amount || ''),
        transaction_date: transaction.transaction_date || '',
        note: '',
        invoice_id: String(transaction.invoice_id || ''),
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        put(`/transactions/${transaction.id}`);
    }

    return (
        <>
            <Head title={t('transactions.edit')} />
            <div className="mx-auto max-w-2xl space-y-4">
                <PageHeader
                    title={`${t('transactions.edit')}: ${transaction.ref}`}
                />
                <Card>
                    <CardHeader>
                        <CardTitle>{t('transactions.transactionInfo')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label>{t('common.customer')} *</Label>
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
                                    <Label>
                                        {t('transactions.transactionType')} *
                                    </Label>
                                    <Select
                                        value={data.transaction_type_id}
                                        onValueChange={(v) =>
                                            setData('transaction_type_id', v)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder={t('transactions.selectType')} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {transactionTypes.map((type) => (
                                                <SelectItem
                                                    key={type.id}
                                                    value={String(type.id)}
                                                >
                                                    {getTransactionTypeLabel(
                                                        type,
                                                        t,
                                                    )}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError
                                        message={errors.transaction_type_id}
                                    />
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
                                                    {getCurrencyLabel(c, t)}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.currency_id} />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.amount')} *</Label>
                                    <NumericInput
                                        value={data.amount}
                                        onValueChange={(v) =>
                                            setData('amount', v)
                                        }
                                    />
                                    <InputError message={errors.amount} />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.date')}</Label>
                                    <Input
                                        type="date"
                                        value={data.transaction_date}
                                        onChange={(e) =>
                                            setData(
                                                'transaction_date',
                                                e.target.value,
                                            )
                                        }
                                    />
                                    <InputError
                                        message={errors.transaction_date}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>
                                        {t('transactions.linkedInvoice')}
                                    </Label>
                                    <Select
                                        value={data.invoice_id}
                                        onValueChange={(v) =>
                                            setData(
                                                'invoice_id',
                                                v === 'none' ? '' : v,
                                            )
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder={t('transactions.selectInvoice')} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="none">
                                                {t('transactions.noInvoice')}
                                            </SelectItem>
                                            {invoices.map((inv) => (
                                                <SelectItem
                                                    key={inv.id}
                                                    value={String(inv.id)}
                                                >
                                                    {inv.ref}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.invoice_id} />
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
                            <div className="flex gap-2">
                                <Button type="submit" disabled={processing}>
                                    {t('common.update')}
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href="/transactions">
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
