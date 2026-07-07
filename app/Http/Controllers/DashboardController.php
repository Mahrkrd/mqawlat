<?php

namespace App\Http\Controllers;

use App\Models\Expense;
use App\Models\Invoice;
use App\Models\Transaction;
use App\Models\TransactionType;
use App\Models\Currency;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        // Default date range: from first expense's created_at to today
        $firstDate = $this->scopeViewable(Expense::query())->value('created_at');
        $from = $request->get('from', $firstDate ? Carbon::parse($firstDate)->toDateString() : now()->toDateString());
        $to = $request->get('to', now()->toDateString());

        $fromStart = Carbon::parse($from)->startOfDay();
        $toEnd = Carbon::parse($to)->endOfDay();

        // Outstanding debt per currency — the real amount customers still owe
        // right now. Deliberately NOT date-filtered: a customer's debt is a
        // running balance across their whole history, so limiting it to a
        // window would report the wrong "owed" figure.
        $debtByCurrency = $this->outstandingDebtByCurrency();

        // Currencies are per-workspace, so the Super Admin's combined view has
        // several ids sharing one name (USD/IQD per user). Group by name and sum
        // across every id for that name; a normal user has one id per name.
        $currencyGroups = $this->scopeViewable(Currency::query())->get()->groupBy('name');

        // Transaction type ids are per-workspace, so resolve deposit/withdrawal
        // types by their operation rather than assuming fixed ids.
        $depositTypeIds = $this->scopeViewable(TransactionType::query())->where('operation', '+')->pluck('id');
        $withdrawalTypeIds = $this->scopeViewable(TransactionType::query())->where('operation', '-')->pluck('id');

        $currencyStats = [];

        foreach ($currencyGroups as $name => $group) {
            $currencyIds = $group->pluck('id');

            // Total = Expenses (by created_at) + Withdrawals (by created_at)
            $expenseTotal = (float) $this->scopeViewable(Expense::query())
                ->whereIn('currency_id', $currencyIds)
                ->whereBetween('created_at', [$fromStart, $toEnd])
                ->sum('amount');

            $withdrawalTotal = (float) $this->scopeViewable(Transaction::query())
                ->whereIn('currency_id', $currencyIds)
                ->whereIn('transaction_type_id', $withdrawalTypeIds)
                ->whereBetween('created_at', [$fromStart, $toEnd])
                ->sum('amount');

            $total = $expenseTotal + $withdrawalTotal;

            // Paid = Deposits (by created_at)
            $paid = (float) $this->scopeViewable(Transaction::query())
                ->whereIn('currency_id', $currencyIds)
                ->whereIn('transaction_type_id', $depositTypeIds)
                ->whereBetween('created_at', [$fromStart, $toEnd])
                ->sum('amount');

            $debt = (float) $currencyIds->sum(fn ($id) => $debtByCurrency[$id] ?? 0.0);

            $currencyStats[] = [
                'currency' => $name,
                'total' => $total,
                'paid' => $paid,
                'debt' => $debt,
            ];
        }

        return Inertia::render('dashboard', [
            'currencyStats' => $currencyStats,
            'filters' => ['from' => $from, 'to' => $to],
        ]);
    }

    /**
     * Total outstanding debt per currency across all customers.
     *
     * For each customer + currency we compute the running balance
     * (deposits - withdrawals - expenses - invoices) — the same formula the
     * customer page uses — and add up only the shortfall of customers whose
     * balance is negative. Customers in credit never offset real debtors, so
     * the figure is the true total owed (and never negative).
     *
     * @return array<int, float>  [currencyId => debt]
     */
    private function outstandingDebtByCurrency(): array
    {
        // net[currencyId][customerId] = deposits - withdrawals - expenses - invoices
        $net = [];

        $addNet = function (?int $currencyId, ?int $customerId, float $delta) use (&$net) {
            if ($currencyId === null || $customerId === null) {
                return;
            }
            $net[$currencyId][$customerId] = ($net[$currencyId][$customerId] ?? 0.0) + $delta;
        };

        // Map transaction type id => operation ('+' deposit / '-' withdrawal).
        $operations = $this->scopeViewable(TransactionType::query())->pluck('operation', 'id');

        $this->scopeViewable(Transaction::query())
            ->whereNotNull('customer_id')
            ->groupBy('customer_id', 'currency_id', 'transaction_type_id')
            ->selectRaw('customer_id as cid, currency_id, transaction_type_id as tid, SUM(amount) as total')
            ->get()
            ->each(function ($row) use ($addNet, $operations) {
                $op = $operations[$row->tid] ?? null;
                if ($op === null) {
                    return;
                }
                $sign = $op === '+' ? 1 : -1;
                $addNet((int) $row->currency_id, (int) $row->cid, $sign * (float) $row->total);
            });

        $this->scopeViewable(Expense::query())
            ->whereNotNull('customer_id')
            ->groupBy('customer_id', 'currency_id')
            ->selectRaw('customer_id as cid, currency_id, SUM(amount) as total')
            ->get()
            ->each(fn ($row) => $addNet((int) $row->currency_id, (int) $row->cid, -(float) $row->total));

        // Only unpaid invoices are owed; a paid invoice is settled and must not
        // inflate the outstanding debt.
        $this->scopeViewable(Invoice::query())
            ->whereNotNull('customer_id')
            ->where('payment_status', '!=', 'paid')
            ->groupBy('customer_id', 'currency_id')
            ->selectRaw('customer_id as cid, currency_id, SUM(total_price) as total')
            ->get()
            ->each(fn ($row) => $addNet((int) $row->currency_id, (int) $row->cid, -(float) $row->total));

        $debt = [];
        foreach ($net as $currencyId => $perCustomer) {
            $sum = 0.0;
            foreach ($perCustomer as $balance) {
                if ($balance < 0) {
                    $sum += -$balance;
                }
            }
            $debt[$currencyId] = $sum;
        }

        return $debt;
    }
}
