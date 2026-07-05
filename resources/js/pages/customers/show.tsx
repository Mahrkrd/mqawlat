import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Pencil } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Pagination } from '@/components/pagination';
import { StatusBadge } from '@/components/status-badge';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNumerals } from '@/hooks/use-numerals';
import { usePermissions } from '@/hooks/use-permissions';
import { getCurrencyLabel } from '@/lib/currency';
import { formatDate } from '@/lib/date';
import { isRtlLanguage } from '@/lib/i18n';
import { getTransactionTypeLabel } from '@/lib/transaction-types';
import type { Customer } from '@/types/auth';
import type {
    PaginatedData,
    Invoice,
    Expense,
    Transaction,
} from '@/types/models';

interface Props {
    customer: Customer;
    invoices: PaginatedData<Invoice>;
    expenses: PaginatedData<Expense>;
    transactions: PaginatedData<Transaction>;
    balances: Record<
        string,
        {
            deposits: number;
            withdrawals: number;
            expenses: number;
            invoices: number;
            balance: number;
        }
    >;
}

export default function CustomerShow({
    customer,
    invoices,
    expenses,
    transactions,
    balances,
}: Props) {
    const { t, i18n } = useTranslation();
    const { fmt } = useNumerals();
    const { canWrite } = usePermissions();

    return (
        <>
            <Head title={customer.name} />
            <div className="space-y-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <Button variant="ghost" size="icon" asChild>
                            <Link href="/customers">
                                <ArrowRight className="h-4 w-4 ltr:rotate-180" />
                            </Link>
                        </Button>
                        <div className="min-w-0">
                            <h1 className="truncate text-xl font-bold tracking-tight sm:text-2xl">
                                {customer.name}
                            </h1>
                            <p className="truncate text-sm text-muted-foreground">
                                {customer.phone} | {customer.address}
                            </p>
                        </div>
                    </div>
                    {canWrite && (
                        <Button asChild className="shrink-0">
                            <Link href={`/customers/${customer.id}/edit`}>
                                <Pencil className="me-2 h-4 w-4" />
                                {t('common.edit')}
                            </Link>
                        </Button>
                    )}
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    {Object.entries(balances).map(([currency, data]) => (
                        <Card key={currency}>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm">
                                    {getCurrencyLabel({ name: currency }, t)}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                    <span>{t('customers.deposits')}:</span>
                                    <span className="text-green-600">
                                        {fmt(data.deposits)}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span>{t('customers.withdrawals')}:</span>
                                    <span className="text-red-600">
                                        {fmt(data.withdrawals)}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        {t('customers.totalExpenses')}:
                                    </span>
                                    <span className="text-orange-600">
                                        {fmt(data.expenses)}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span>
                                        {t('customers.totalInvoices')}:
                                    </span>
                                    <span>{fmt(data.invoices)}</span>
                                </div>
                                <div className="flex justify-between border-t pt-1 font-bold">
                                    <span>{t('customers.balance')}:</span>
                                    <span>
                                        {fmt(Math.max(0, data.balance))}
                                    </span>
                                </div>
                                <div
                                    className={`flex justify-between font-bold ${data.balance < 0 ? 'text-destructive' : 'text-muted-foreground'}`}
                                >
                                    <span>{t('customers.debt')}:</span>
                                    <span>
                                        {fmt(
                                            data.balance < 0
                                                ? -data.balance
                                                : 0,
                                        )}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <Tabs defaultValue="invoices" dir={isRtlLanguage(i18n.language) ? 'rtl' : 'ltr'}>
                    <TabsList>
                        <TabsTrigger value="invoices">
                            {t('customers.tabs.invoices')} ({invoices.total})
                        </TabsTrigger>
                        <TabsTrigger value="expenses">
                            {t('customers.tabs.expenses')} ({expenses.total})
                        </TabsTrigger>
                        <TabsTrigger value="transactions">
                            {t('customers.tabs.transactions')} (
                            {transactions.total})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="invoices">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>{t('common.reference')}</TableHead>
                                    <TableHead>{t('common.date')}</TableHead>
                                    <TableHead>{t('common.total')}</TableHead>
                                    <TableHead>{t('common.currency')}</TableHead>
                                    <TableHead>{t('common.status')}</TableHead>
                                    <TableHead>{t('common.actions')}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {invoices.data.map((inv) => (
                                    <TableRow key={inv.id}>
                                        <TableCell>{inv.ref}</TableCell>
                                        <TableCell>{formatDate(inv.date)}</TableCell>
                                        <TableCell>
                                            {fmt(inv.total_price)}
                                        </TableCell>
                                        <TableCell>
                                            {getCurrencyLabel(
                                                inv.currency,
                                                t,
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <StatusBadge
                                                status={inv.payment_status}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                asChild
                                            >
                                                <Link
                                                    href={`/invoices/${inv.id}`}
                                                >
                                                    {t('common.view')}
                                                </Link>
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        <Pagination links={invoices.links} />
                    </TabsContent>

                    <TabsContent value="expenses">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>{t('expenses.description')}</TableHead>
                                    <TableHead>{t('common.category')}</TableHead>
                                    <TableHead>{t('common.amount')}</TableHead>
                                    <TableHead>{t('common.currency')}</TableHead>
                                    <TableHead>{t('common.date')}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {expenses.data.map((exp) => (
                                    <TableRow key={exp.id}>
                                        <TableCell>
                                            {exp.title || '-'}
                                        </TableCell>
                                        <TableCell>
                                            {exp.category?.name}
                                        </TableCell>
                                        <TableCell>
                                            {fmt(exp.amount)}
                                        </TableCell>
                                        <TableCell>
                                            {getCurrencyLabel(
                                                exp.currency,
                                                t,
                                            )}
                                        </TableCell>
                                        <TableCell>{formatDate(exp.date)}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        <Pagination links={expenses.links} />
                    </TabsContent>

                    <TabsContent value="transactions">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>{t('common.reference')}</TableHead>
                                    <TableHead>{t('common.type')}</TableHead>
                                    <TableHead>{t('common.amount')}</TableHead>
                                    <TableHead>{t('common.currency')}</TableHead>
                                    <TableHead>{t('common.date')}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {transactions.data.map((trx) => (
                                    <TableRow key={trx.id}>
                                        <TableCell>{trx.ref}</TableCell>
                                        <TableCell>
                                            {getTransactionTypeLabel(
                                                trx.transactionType,
                                                t,
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            {fmt(trx.amount)}
                                        </TableCell>
                                        <TableCell>
                                            {getCurrencyLabel(
                                                trx.currency,
                                                t,
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            {formatDate(trx.transaction_date)}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        <Pagination links={transactions.links} />
                    </TabsContent>
                </Tabs>
            </div>
        </>
    );
}
