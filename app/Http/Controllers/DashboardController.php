<?php

namespace App\Http\Controllers;

use App\Models\Invoice;
use App\Models\Transaction;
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
        $currencyStats = [];

        foreach ($currencies as $currency) {
            $invoiceQuery = Invoice::where('client_id', $clientId)
                ->where('currency_id', $currency->id);
            $depositQuery = Transaction::where('client_id', $clientId)
                ->where('currency_id', $currency->id)
                ->whereHas('transactionType', fn($q) => $q->where('operation', '+'));

            if ($from) {
                $invoiceQuery->where('date', '>=', $from);
                $depositQuery->where('transaction_date', '>=', $from);
            }
            if ($to) {
                $invoiceQuery->where('date', '<=', $to);
                $depositQuery->where('transaction_date', '<=', $to);
            }

            $total = (float) $invoiceQuery->sum('total_price');
            $paid = (float) $depositQuery->sum('amount');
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
