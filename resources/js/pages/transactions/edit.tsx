import { Head, useForm, Link } from '@inertiajs/react';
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
            <Head title={`تعديل المعاملة ${transaction.ref}`} />
            <div className="mx-auto max-w-2xl space-y-4">
                <h1 className="text-2xl font-bold">
                    تعديل المعاملة: {transaction.ref}
                </h1>
                <Card>
                    <CardHeader>
                        <CardTitle>بيانات المعاملة</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label>العميل *</Label>
                                    <Select
                                        value={data.customer_id}
                                        onValueChange={(v) =>
                                            setData('customer_id', v)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="اختر العميل" />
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
                                    <Label>نوع المعاملة *</Label>
                                    <Select
                                        value={data.transaction_type_id}
                                        onValueChange={(v) =>
                                            setData('transaction_type_id', v)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="اختر النوع" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {transactionTypes.map((t) => (
                                                <SelectItem
                                                    key={t.id}
                                                    value={String(t.id)}
                                                >
                                                    {t.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError
                                        message={errors.transaction_type_id}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>العملة *</Label>
                                    <Select
                                        value={data.currency_id}
                                        onValueChange={(v) =>
                                            setData('currency_id', v)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="اختر العملة" />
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
                                    <Label>المبلغ *</Label>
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
                                    <Label>التاريخ</Label>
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
                                    <Label>الفاتورة (اختياري)</Label>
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
                                            <SelectValue placeholder="ربط بفاتورة" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="none">
                                                بدون فاتورة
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
                                <Label>ملاحظة</Label>
                                <Textarea
                                    value={data.note}
                                    onChange={(e) =>
                                        setData('note', e.target.value)
                                    }
                                    placeholder="ملاحظات إضافية..."
                                    rows={3}
                                />
                                <InputError message={errors.note} />
                            </div>
                            <div className="flex gap-2">
                                <Button type="submit" disabled={processing}>
                                    تحديث المعاملة
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href="/transactions">إلغاء</Link>
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
