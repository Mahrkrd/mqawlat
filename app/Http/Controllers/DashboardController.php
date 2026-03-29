<?php

namespace App\Http\Controllers;

use App\Models\Expense;
use App\Models\Transaction;
use App\Models\Invoice;
use App\Models\Currency;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $clientId = Auth::user()->client_id;
        $from = $request->get('from');
        $to = $request->get('to');

        $currencies = Currency::all();
        $stats = [];

        foreach ($currencies as $currency) {
            $expenseQuery = Expense::where('client_id', $clientId)->where('currency_id', $currency->id);
            $depositQuery = Transaction::where('client_id', $clientId)->where('currency_id', $currency->id)
                ->whereHas('transactionType', fn($q) => $q->where('operation', '+'));
            $withdrawalQuery = Transaction::where('client_id', $clientId)->where('currency_id', $currency->id)
                ->whereHas('transactionType', fn($q) => $q->where('operation', '-'));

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

            $stats[$currency->name] = [
                'expenses' => $expenseQuery->sum('amount'),
                'deposits' => $depositQuery->sum('amount'),
                'withdrawals' => $withdrawalQuery->sum('amount'),
            ];
        }

        $invoiceQuery = Invoice::where('client_id', $clientId);
        if ($from) $invoiceQuery->where('date', '>=', $from);
        if ($to) $invoiceQuery->where('date', '<=', $to);

        return Inertia::render('dashboard', [
            'stats' => $stats,
            'totalInvoices' => $invoiceQuery->count(),
            'paidInvoices' => (clone $invoiceQuery)->where('payment_status', 'paid')->count(),
            'unpaidInvoices' => (clone $invoiceQuery)->where('payment_status', 'unpaid')->count(),
            'filters' => ['from' => $from, 'to' => $to],
        ]);
    }
}
