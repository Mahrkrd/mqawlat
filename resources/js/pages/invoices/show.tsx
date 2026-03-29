import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { StatusBadge } from '@/components/status-badge';
import { ArrowRight, Printer } from 'lucide-react';
import type { Invoice } from '@/types/models';

const feeLabels: Record<string, string> = {
    fee_customs: 'رسوم الجمارك',
    fee_export_price: 'سعر التصدير',
    fee_declaration: 'رسوم البيان',
    fee_worker: 'أجور العمال',
    fee_sgs: 'SGS',
    fee_discovery: 'كلفة الكشف',
    fee_name_change: 'تغيير الاسم',
    fee_discovery_tasreha: 'كشف تصريح',
    fee_other: 'مصاريف أخرى',
    fee_customs_penalty: 'غرامة جمركية',
    fee_dp: 'DP',
};

export default function InvoiceShow({ invoice }: { invoice: Invoice }) {
    return (
        <>
            <Head title={`فاتورة ${invoice.ref}`} />
            <div className="mx-auto max-w-4xl space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" asChild>
                            <Link href="/invoices">
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </Button>
                        <h1 className="text-2xl font-bold">
                            فاتورة {invoice.ref}
                        </h1>
                    </div>
                    <div className="flex gap-2">
                        <Button asChild>
                            <a
                                href={`/invoices/${invoice.id}/print`}
                                target="_blank"
                            >
                                <Printer className="ml-2 h-4 w-4" />
                                طباعة
                            </a>
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href={`/invoices/${invoice.id}/edit`}>
                                تعديل
                            </Link>
                        </Button>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>معلومات الفاتورة</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 text-sm md:grid-cols-3">
                            <div>
                                <span className="font-bold">العميل:</span>{' '}
                                {invoice.customer?.name}
                            </div>
                            <div>
                                <span className="font-bold">التاريخ:</span>{' '}
                                {invoice.date || '-'}
                            </div>
                            <div>
                                <span className="font-bold">الحالة:</span>{' '}
                                <StatusBadge status={invoice.payment_status} />
                            </div>
                            <div>
                                <span className="font-bold">مندوب الشركة:</span>{' '}
                                {invoice.company_rep || '-'}
                            </div>
                            <div>
                                <span className="font-bold">اسم السائق:</span>{' '}
                                {invoice.driver_name || '-'}
                            </div>
                            <div>
                                <span className="font-bold">رقم السيارة:</span>{' '}
                                {invoice.car_plate || '-'}
                            </div>
                            <div>
                                <span className="font-bold">
                                    رقم المانيفست:
                                </span>{' '}
                                {invoice.manifest_number || '-'}
                            </div>
                            <div>
                                <span className="font-bold">نوع المنتج:</span>{' '}
                                {invoice.product_type || '-'}
                            </div>
                            <div>
                                <span className="font-bold">العملة:</span>{' '}
                                {invoice.currency?.name || '-'}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>تفاصيل الرسوم</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>البيان</TableHead>
                                    <TableHead>المبلغ</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {Object.entries(feeLabels).map(
                                    ([key, label], i) => (
                                        <TableRow key={key}>
                                            <TableCell>{i + 1}</TableCell>
                                            <TableCell>{label}</TableCell>
                                            <TableCell>
                                                {Number(
                                                    (invoice as any)[key] || 0,
                                                ).toLocaleString()}
                                            </TableCell>
                                        </TableRow>
                                    ),
                                )}
                                <TableRow className="bg-muted font-bold">
                                    <TableCell colSpan={2}>الإجمالي</TableCell>
                                    <TableCell>
                                        {Number(
                                            invoice.total_price,
                                        ).toLocaleString()}{' '}
                                        {invoice.currency?.name}
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
