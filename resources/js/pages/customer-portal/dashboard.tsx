import { Head } from '@inertiajs/react';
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
import { formatDate } from '@/lib/date';
import { getCurrencyLabel } from '@/lib/currency';
import { isRtlLanguage } from '@/lib/i18n';
import { getTransactionTypeLabel } from '@/lib/transaction-types';
import type { Customer } from '@/types/auth';
import type {
    PaginatedData,
    Invoice,
    Expense,
    Transaction,
} from '@/types/models';

interface PortalDashboardProps {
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

export default function PortalDashboard({
    customer,
    invoices,
    expenses,
    transactions,
    balances,
}: PortalDashboardProps) {
    const { t, i18n } = useTranslation();
    const { fmt } = useNumerals();
    const dir = isRtlLanguage(i18n.language) ? 'rtl' : 'ltr';

    return (
        <>
            <Head title={customer.name} />
            <div className="space-y-6">
                <div className="min-w-0">
                    <h1 className="truncate text-xl font-bold tracking-tight sm:text-2xl">
                        {customer.name}
                    </h1>
                    <p className="truncate text-sm text-muted-foreground">
                        {customer.phone} | {customer.address}
                    </p>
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
                                    <span>{t('customers.totalExpenses')}:</span>
                                    <span className="text-orange-600">
                                        {fmt(data.expenses)}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span>{t('customers.totalInvoices')}:</span>
                                    <span>{fmt(data.invoices)}</span>
                                </div>
                                <div className="flex justify-between border-t pt-1 font-bold">
                                    <span>{t('customers.balance')}:</span>
                                    <span>{fmt(Math.max(0, data.balance))}</span>
                                </div>
                                <div
                                    className={`flex justify-between font-bold ${data.balance < 0 ? 'text-destructive' : 'text-muted-foreground'}`}
                                >
                                    <span>{t('customers.debt')}:</span>
                                    <span>
                                        {fmt(data.balance < 0 ? -data.balance : 0)}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="flex gap-2">
                    <Button asChild variant="outline">
                        <a href="/portal/expenses/export">
                            {t('customerPortal.exportExpenses')}
                        </a>
                    </Button>
                    <Button asChild variant="outline">
                        <a href="/portal/transactions/export">
                            {t('customerPortal.exportTransactions')}
                        </a>
                    </Button>
                </div>

                <Tabs defaultValue="invoices" dir={dir}>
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
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {invoices.data.map((inv) => (
                                    <TableRow key={inv.id}>
                                        <TableCell>{inv.ref}</TableCell>
                                        <TableCell>
                                            {formatDate(inv.date)}
                                        </TableCell>
                                        <TableCell>
                                            {fmt(inv.total_price)}
                                        </TableCell>
                                        <TableCell>
                                            {getCurrencyLabel(inv.currency, t)}
                                        </TableCell>
                                        <TableCell>
                                            <StatusBadge
                                                status={inv.payment_status}
                                            />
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
                                    <TableHead>
                                        {t('expenses.description')}
                                    </TableHead>
                                    <TableHead>{t('common.category')}</TableHead>
                                    <TableHead>{t('common.amount')}</TableHead>
                                    <TableHead>{t('common.currency')}</TableHead>
                                    <TableHead>{t('common.date')}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {expenses.data.map((exp) => (
                                    <TableRow key={exp.id}>
                                        <TableCell>{exp.title || '-'}</TableCell>
                                        <TableCell>
                                            {exp.category?.name || '-'}
                                        </TableCell>
                                        <TableCell>{fmt(exp.amount)}</TableCell>
                                        <TableCell>
                                            {getCurrencyLabel(exp.currency, t)}
                                        </TableCell>
                                        <TableCell>
                                            {formatDate(exp.date)}
                                        </TableCell>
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
                                        <TableCell>{fmt(trx.amount)}</TableCell>
                                        <TableCell>
                                            {getCurrencyLabel(trx.currency, t)}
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
