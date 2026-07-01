import { Head, useForm, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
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
import { PageHeader } from '@/components/page-header';
import { FEE_KEYS } from '@/lib/fee-keys';

interface Props {
    invoice: Invoice;
    customers: { id: number; name: string }[];
    currencies: Currency[];
}

export default function InvoiceEdit({ invoice, customers, currencies }: Props) {
    const { t } = useTranslation();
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

    const totalPrice = FEE_KEYS.reduce(
        (sum, key) => sum + (Number(data[key]) || 0),
        0,
    );

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        put(`/invoices/${invoice.id}`);
    }

    return (
        <>
            <Head title={t('invoices.edit')} />
            <div className="mx-auto max-w-4xl space-y-4">
                <PageHeader
                    title={`${t('invoices.edit')}: ${invoice.ref}`}
                />
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t('invoices.invoiceInfo')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4 md:grid-cols-3">
                                <div className="space-y-2">
                                    <Label>{t('common.customer')} *</Label>
                                    <Select
                                        value={data.customer_id}
                                        onValueChange={(v) =>
                                            setData('customer_id', v)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder={t('invoices.selectCustomer')} />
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
                                    <Label>{t('common.date')}</Label>
                                    <Input
                                        type="date"
                                        value={data.date}
                                        onChange={(e) =>
                                            setData('date', e.target.value)
                                        }
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('common.currency')}</Label>
                                    <Select
                                        value={data.currency_id}
                                        onValueChange={(v) =>
                                            setData('currency_id', v)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder={t('invoices.selectCurrency')} />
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
                                    <Label>{t('invoice.companyRep')}</Label>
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
                                    <Label>{t('invoice.driverName')}</Label>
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
                                    <Label>{t('invoice.carPlate')}</Label>
                                    <Input
                                        value={data.car_plate}
                                        onChange={(e) =>
                                            setData('car_plate', e.target.value)
                                        }
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>{t('invoice.manifestNumber')}</Label>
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
                                    <Label>{t('invoice.productType')}</Label>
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
                                    <Label>{t('invoice.paymentStatus')}</Label>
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
                                                {t('invoice.paid')}
                                            </SelectItem>
                                            <SelectItem value="unpaid">
                                                {t('invoice.unpaid')}
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>{t('invoice.feeDetails')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4 md:grid-cols-3">
                                {FEE_KEYS.map((key) => (
                                    <div key={key} className="space-y-2">
                                        <Label>{t(`invoice.fees.${key}`)}</Label>
                                        <Input
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={data[key]}
                                            onChange={(e) =>
                                                setData(
                                                    key as any,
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
                                    {t('common.total')}:{' '}
                                    {totalPrice.toLocaleString()}
                                </span>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex gap-2">
                        <Button type="submit" disabled={processing}>
                            {t('common.update')}
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href="/invoices">{t('common.cancel')}</Link>
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}
