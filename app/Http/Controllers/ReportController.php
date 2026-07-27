<?php

namespace App\Http\Controllers;

use App\Enums\TransactionType;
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

        // The system currencies are global, but a workspace may add custom ones,
        // so the Super Admin's combined view can still have several ids sharing a
        // name. Group by name and aggregate across all ids for that name.
        $currencyGroups = Currency::forClient($this->viewableClientId())->get()->groupBy('name');
        $report = [];

        foreach ($currencyGroups as $name => $group) {
            $currencyIds = $group->pluck('id');

            $expenseQuery = $this->scopeViewable(Expense::query())->whereIn('currency_id', $currencyIds);
            $depositQuery = $this->scopeViewable(Transaction::query())->whereIn('currency_id', $currencyIds)
                ->where('type', TransactionType::Deposit);
            $withdrawalQuery = $this->scopeViewable(Transaction::query())->whereIn('currency_id', $currencyIds)
                ->where('type', TransactionType::Withdrawal);

            if ($from) {
                $expenseQuery->where('date', '>=', $from);
                $depositQuery->where('transaction_date', '>=', $from);
                $withdrawalQuery->where('transaction_date', '>=', $from);
            }
            if ($to) {
                $expenseQuery->where('date', '<=', $to);
                $depositQuery->where('transaction_date', '<=', $to);
                $withdrawalQuery->where('transaction_date', '<=', $to);
            }

            $report[$name] = [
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
