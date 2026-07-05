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
        $clientId = Auth::user()->client_id;
        $from = $request->get('from');
        $to = $request->get('to');

        $currencies = Currency::where('client_id', $clientId)->get();
        $report = [];

        foreach ($currencies as $currency) {
            $invoiceQuery = Invoice::where('client_id', $clientId)->where('currency_id', $currency->id);
            $expenseQuery = Expense::where('client_id', $clientId)->where('currency_id', $currency->id);
            $depositQuery = Transaction::where('client_id', $clientId)->where('currency_id', $currency->id)
                ->whereHas('transactionType', fn($q) => $q->where('operation', '+'));
            $withdrawalQuery = Transaction::where('client_id', $clientId)->where('currency_id', $currency->id)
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

            $report[$currency->name] = [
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
