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
import { FileUpload } from '@/components/file-upload';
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
            <Head title="تعديل المصروف" />
            <div className="mx-auto max-w-2xl space-y-4">
                <h1 className="text-2xl font-bold">تعديل المصروف</h1>
                <Card>
                    <CardHeader>
                        <CardTitle>بيانات المصروف</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label>العميل</Label>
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
                                    <Label>الفئة *</Label>
                                    <Select
                                        value={data.category_id}
                                        onValueChange={(v) =>
                                            setData('category_id', v)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="اختر الفئة" />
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
                                        value={data.date}
                                        onChange={(e) =>
                                            setData('date', e.target.value)
                                        }
                                    />
                                    <InputError message={errors.date} />
                                </div>
                                <div className="space-y-2">
                                    <Label>الوصف</Label>
                                    <Input
                                        value={data.title}
                                        onChange={(e) =>
                                            setData('title', e.target.value)
                                        }
                                        placeholder="وصف المصروف"
                                    />
                                    <InputError message={errors.title} />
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
                            <div className="space-y-2">
                                <FileUpload
                                    name="photo"
                                    label="صورة المصروف"
                                    accept="image/*"
                                    currentUrl={expense.photo}
                                    onChange={(file) => setData('photo', file)}
                                />
                                <InputError message={errors.photo} />
                            </div>
                            <div className="flex gap-2">
                                <Button type="submit" disabled={processing}>
                                    تحديث المصروف
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href="/expenses">إلغاء</Link>
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
