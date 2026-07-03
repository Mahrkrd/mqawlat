import { Fragment } from 'react';
import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Pagination } from '@/components/pagination';
import { StatCard } from '@/components/stat-card';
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
        { deposits: number; withdrawals: number; balance: number }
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
            <Head title={t('customerPortal.title')} />
            <div className="space-y-6">
                <h1 className="text-2xl font-bold">
                    {t('customerPortal.welcome')}، {customer.name}
                </h1>

                <div className="grid gap-4 md:grid-cols-3">
                    {Object.entries(balances).map(([currency, data]) => (
                        <Fragment key={currency}>
                            <StatCard
                                title={`${t('common.balance')} (${currency})`}
                                value={Math.max(0, data.balance)}
                                tone={data.balance < 0 ? 'muted' : 'green'}
                            />
                            {data.balance < 0 && (
                                <StatCard
                                    title={`${t('customers.debt')} (${currency})`}
                                    value={-data.balance}
                                    tone="red"
                                />
                            )}
                        </Fragment>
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
                            {t('common.invoices')}
                        </TabsTrigger>
                        <TabsTrigger value="expenses">
                            {t('common.expenses')}
                        </TabsTrigger>
                        <TabsTrigger value="transactions">
                            {t('common.transactions')}
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="invoices">
                        <Card>
                            <CardHeader>
                                <CardTitle>{t('common.invoices')}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>
                                                {t('common.reference')}
                                            </TableHead>
                                            <TableHead>
                                                {t('common.date')}
                                            </TableHead>
                                            <TableHead>
                                                {t('common.total')}
                                            </TableHead>
                                            <TableHead>
                                                {t('common.currency')}
                                            </TableHead>
                                            <TableHead>
                                                {t('common.status')}
                                            </TableHead>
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
                                                    {getCurrencyLabel(
                                                        inv.currency,
                                                        t,
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    <StatusBadge
                                                        status={
                                                            inv.payment_status
                                                        }
                                                    />
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <Pagination links={invoices.links} />
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="expenses">
                        <Card>
                            <CardHeader>
                                <CardTitle>{t('common.expenses')}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>
                                                {t('common.description')}
                                            </TableHead>
                                            <TableHead>
                                                {t('common.category')}
                                            </TableHead>
                                            <TableHead>
                                                {t('common.amount')}
                                            </TableHead>
                                            <TableHead>
                                                {t('common.currency')}
                                            </TableHead>
                                            <TableHead>
                                                {t('common.date')}
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {expenses.data.map((exp) => (
                                            <TableRow key={exp.id}>
                                                <TableCell>
                                                    {exp.title || '-'}
                                                </TableCell>
                                                <TableCell>
                                                    {exp.category?.name || '-'}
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
                                                <TableCell>
                                                    {formatDate(exp.date)}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <Pagination links={expenses.links} />
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="transactions">
                        <Card>
                            <CardHeader>
                                <CardTitle>{t('common.transactions')}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>
                                                {t('common.reference')}
                                            </TableHead>
                                            <TableHead>
                                                {t('common.type')}
                                            </TableHead>
                                            <TableHead>
                                                {t('common.amount')}
                                            </TableHead>
                                            <TableHead>
                                                {t('common.currency')}
                                            </TableHead>
                                            <TableHead>
                                                {t('common.date')}
                                            </TableHead>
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
                                                    {formatDate(
                                                        trx.transaction_date,
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                                <Pagination links={transactions.links} />
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </>
    );
}
