<?php

namespace App\Http\Controllers;

use App\Models\Invoice;
use App\Models\Expense;
use App\Models\Transaction;
use App\Models\Currency;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function index(Request $request)
    {
        $from = $request->get('from');
        $to = $request->get('to');

        // Currencies are per-workspace, so the Super Admin's combined view has
        // several ids sharing one name. Group by name and aggregate across all
        // ids for that name; a normal user has a single id per name.
        $currencyGroups = $this->scopeViewable(Currency::query())->get()->groupBy('name');
        $report = [];

        foreach ($currencyGroups as $name => $group) {
            $currencyIds = $group->pluck('id');

            $invoiceQuery = $this->scopeViewable(Invoice::query())->whereIn('currency_id', $currencyIds);
            $expenseQuery = $this->scopeViewable(Expense::query())->whereIn('currency_id', $currencyIds);
            $depositQuery = $this->scopeViewable(Transaction::query())->whereIn('currency_id', $currencyIds)
                ->whereHas('transactionType', fn($q) => $q->where('operation', '+'));
            $withdrawalQuery = $this->scopeViewable(Transaction::query())->whereIn('currency_id', $currencyIds)
                ->whereHas('transactionType', fn($q) => $q->where('operation', '-'));

            if ($from) {
                $invoiceQuery->where('date', '>=', $from);
                $expenseQuery->where('date', '>=', $from);
                $depositQuery->where('transaction_date', '>=', $from);
                $withdrawalQuery->where('transaction_date', '>=', $from);
            }
            if ($to) {
                $invoiceQuery->where('date', '<=', $to);
                $expenseQuery->where('date', '<=', $to);
                $depositQuery->where('transaction_date', '<=', $to);
                $withdrawalQuery->where('transaction_date', '<=', $to);
            }

            $report[$name] = [
                'totalInvoices' => $invoiceQuery->count(),
                'totalInvoiceValue' => $invoiceQuery->sum('total_price'),
                'totalExpenses' => $expenseQuery->sum('amount'),
                'totalDeposits' => $depositQuery->sum('amount'),
                'totalWithdrawals' => $withdrawalQuery->sum('amount'),
            ];
        }

        return Inertia::render('reports/index', [
            'report' => $report,
            'filters' => ['from' => $from, 'to' => $to],
        ]);
    }
}
