<?php

namespace App\Http\Controllers;

use App\Models\Expense;
use App\Models\Transaction;
use App\Models\Currency;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $clientId = Auth::user()->client_id;

        // Default date range: from first expense's created_at to today
        $firstDate = Expense::where('client_id', $clientId)->value('created_at');
        $from = $request->get('from', $firstDate ? Carbon::parse($firstDate)->toDateString() : now()->toDateString());
        $to = $request->get('to', now()->toDateString());

        $currencies = Currency::all();
        $currencyStats = [];

        $fromStart = Carbon::parse($from)->startOfDay();
        $toEnd = Carbon::parse($to)->endOfDay();

        foreach ($currencies as $currency) {
            // Total = Expenses (by created_at) + Withdrawals (by created_at)
            $expenseTotal = (float) Expense::where('client_id', $clientId)
                ->where('currency_id', $currency->id)
                ->whereBetween('created_at', [$fromStart, $toEnd])
                ->sum('amount');

            $withdrawalTotal = (float) Transaction::where('client_id', $clientId)
                ->where('currency_id', $currency->id)
                ->where('transaction_type_id', 2)
                ->whereBetween('created_at', [$fromStart, $toEnd])
                ->sum('amount');

            $total = $expenseTotal + $withdrawalTotal;

            // Paid = Deposits (by created_at)
            $paid = (float) Transaction::where('client_id', $clientId)
                ->where('currency_id', $currency->id)
                ->where('transaction_type_id', 1)
                ->whereBetween('created_at', [$fromStart, $toEnd])
                ->sum('amount');

            $unpaid = $total - $paid;

            $currencyStats[] = [
                'currency' => $currency->name,
                'total' => $total,
                'paid' => $paid,
                'unpaid' => $unpaid,
            ];
        }

        return Inertia::render('dashboard', [
            'currencyStats' => $currencyStats,
            'filters' => ['from' => $from, 'to' => $to],
        ]);
    }
}
