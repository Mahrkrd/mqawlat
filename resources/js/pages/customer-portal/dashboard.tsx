import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { StatusBadge } from '@/components/status-badge';
import { Pagination } from '@/components/pagination';
import { StatCard } from '@/components/stat-card';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/date';
import { isRtlLanguage } from '@/lib/i18n';
import type {
    PaginatedData,
    Invoice,
    Expense,
    Transaction,
} from '@/types/models';
import type { Customer } from '@/types/auth';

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
                        <StatCard
                            key={currency}
                            title={`${t('common.balance')} (${currency})`}
                            value={data.balance.toLocaleString()}
                        />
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
                                                    {Number(
                                                        inv.total_price,
                                                    ).toLocaleString()}
                                                </TableCell>
                                                <TableCell>
                                                    {inv.currency?.name || '-'}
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
                                                    {Number(
                                                        exp.amount,
                                                    ).toLocaleString()}
                                                </TableCell>
                                                <TableCell>
                                                    {exp.currency?.name || '-'}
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
                                                    {trx.transactionType
                                                        ?.name || '-'}
                                                </TableCell>
                                                <TableCell>
                                                    {Number(
                                                        trx.amount,
                                                    ).toLocaleString()}
                                                </TableCell>
                                                <TableCell>
                                                    {trx.currency?.name || '-'}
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
