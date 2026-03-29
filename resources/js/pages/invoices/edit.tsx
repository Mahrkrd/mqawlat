import { Head, useForm, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import InputError from '@/components/input-error';
import type { Currency, Invoice } from '@/types/models';

const feeFields = [
    { key: 'fee_customs', label: 'رسوم الجمارك' },
    { key: 'fee_export_price', label: 'سعر التصدير' },
    { key: 'fee_declaration', label: 'رسوم البيان' },
    { key: 'fee_worker', label: 'أجور العمال' },
    { key: 'fee_sgs', label: 'SGS' },
    { key: 'fee_discovery', label: 'كلفة الكشف' },
    { key: 'fee_name_change', label: 'تغيير الاسم' },
    { key: 'fee_discovery_tasreha', label: 'كشف تصريح' },
    { key: 'fee_other', label: 'مصاريف أخرى' },
    { key: 'fee_customs_penalty', label: 'غرامة جمركية' },
    { key: 'fee_dp', label: 'DP' },
] as const;

interface Props {
    invoice: Invoice;
    customers: { id: number; name: string }[];
    currencies: Currency[];
}

export default function InvoiceEdit({ invoice, customers, currencies }: Props) {
    const { data, setData, put, processing, errors } = useForm<
        Record<string, any>
    >({
        customer_id: String(invoice.customer_id || ''),
        date: invoice.date || '',
        company_rep: invoice.company_rep || '',
        driver_name: invoice.driver_name || '',
        car_plate: invoice.car_plate || '',
        manifest_number: invoice.manifest_number || '',
        product_type: invoice.product_type || '',
        fee_customs: invoice.fee_customs || 0,
        fee_export_price: invoice.fee_export_price || 0,
        fee_declaration: invoice.fee_declaration || 0,
        fee_worker: invoice.fee_worker || 0,
        fee_sgs: invoice.fee_sgs || 0,
        fee_discovery: invoice.fee_discovery || 0,
        fee_name_change: invoice.fee_name_change || 0,
        fee_discovery_tasreha: invoice.fee_discovery_tasreha || 0,
        fee_other: invoice.fee_other || 0,
        fee_customs_penalty: invoice.fee_customs_penalty || 0,
        fee_dp: invoice.fee_dp || 0,
        currency_id: String(invoice.currency_id || ''),
        payment_status: invoice.payment_status || 'unpaid',
    });

    const totalPrice = feeFields.reduce(
        (sum, f) => sum + (Number(data[f.key]) || 0),
        0,
    );

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        put(`/invoices/${invoice.id}`);
    }

    return (
        <>
            <Head title={`تعديل فاتورة ${invoice.ref}`} />
            <div className="mx-auto max-w-4xl space-y-4">
                <h1 className="text-2xl font-bold">
                    تعديل الفاتورة: {invoice.ref}
                </h1>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>معلومات الفاتورة</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4 md:grid-cols-3">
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
                                    <Label>التاريخ</Label>
                                    <Input
                                        type="date"
                                        value={data.date}
                                        onChange={(e) =>
                                            setData('date', e.target.value)
                                        }
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>العملة</Label>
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
                                </div>
                                <div className="space-y-2">
                                    <Label>مندوب الشركة</Label>
                                    <Input
                                        value={data.company_rep}
                                        onChange={(e) =>
                                            setData(
                                                'company_rep',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>اسم السائق</Label>
                                    <Input
                                        value={data.driver_name}
                                        onChange={(e) =>
                                            setData(
                                                'driver_name',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>رقم السيارة</Label>
                                    <Input
                                        value={data.car_plate}
                                        onChange={(e) =>
                                            setData('car_plate', e.target.value)
                                        }
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>رقم المانيفست</Label>
                                    <Input
                                        value={data.manifest_number}
                                        onChange={(e) =>
                                            setData(
                                                'manifest_number',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>نوع المنتج</Label>
                                    <Input
                                        value={data.product_type}
                                        onChange={(e) =>
                                            setData(
                                                'product_type',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>حالة الدفع</Label>
                                    <Select
                                        value={data.payment_status}
                                        onValueChange={(v) =>
                                            setData('payment_status', v)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="paid">
                                                مدفوع
                                            </SelectItem>
                                            <SelectItem value="unpaid">
                                                غير مدفوع
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>تفاصيل الرسوم</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4 md:grid-cols-3">
                                {feeFields.map((f) => (
                                    <div key={f.key} className="space-y-2">
                                        <Label>{f.label}</Label>
                                        <Input
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={data[f.key]}
                                            onChange={(e) =>
                                                setData(
                                                    f.key as any,
                                                    parseFloat(
                                                        e.target.value,
                                                    ) || 0,
                                                )
                                            }
                                        />
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 rounded-lg bg-muted p-4 text-center">
                                <span className="text-lg font-bold">
                                    الإجمالي: {totalPrice.toLocaleString()}
                                </span>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex gap-2">
                        <Button type="submit" disabled={processing}>
                            تحديث الفاتورة
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href="/invoices">إلغاء</Link>
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}
