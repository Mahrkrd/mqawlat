<?php

namespace App\Http\Controllers;

use App\Models\Currency;
use App\Exports\ExpensesExport;
use App\Exports\TransactionsExport;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class CustomerPortalController extends Controller
{
    public function index()
    {
        $customer = Auth::guard('customer')->user();
        $customer->load('client');

        $invoices = $customer->invoices()->with('currency')->latest()->paginate(10, ['*'], 'invoices_page');
        $expenses = $customer->expenses()->with(['category', 'currency'])->latest()->paginate(10, ['*'], 'expenses_page');
        $transactions = $customer->transactions()->with(['transactionType', 'currency'])->latest()->paginate(10, ['*'], 'transactions_page');

        $currencies = Currency::where('client_id', $customer->client_id)->get();
        $balances = [];
        foreach ($currencies as $currency) {
            // Same formula the admin customer profile uses, so the debt the
            // customer sees here matches exactly:
            // balance = deposits - withdrawals - expenses - invoices.
            $deposits = $customer->transactions()->whereHas('transactionType', fn($q) => $q->where('operation', '+'))->where('currency_id', $currency->id)->sum('amount');
            $withdrawals = $customer->transactions()->whereHas('transactionType', fn($q) => $q->where('operation', '-'))->where('currency_id', $currency->id)->sum('amount');
            $totalExpenses = $customer->expenses()->where('currency_id', $currency->id)->sum('amount');
            // Only unpaid invoices are owed; paid invoices are settled, not debt.
            $totalInvoices = $customer->invoices()->where('currency_id', $currency->id)->where('payment_status', '!=', 'paid')->sum('total_price');
            $balances[$currency->name] = [
                'deposits' => $deposits,
                'withdrawals' => $withdrawals,
                'expenses' => $totalExpenses,
                'invoices' => $totalInvoices,
                'balance' => $deposits - $withdrawals - $totalExpenses - $totalInvoices,
            ];
        }

        return Inertia::render('customer-portal/dashboard', [
            'customer' => $customer,
            'invoices' => $invoices,
            'expenses' => $expenses,
            'transactions' => $transactions,
            'balances' => $balances,
        ]);
    }

    public function exportExpenses()
    {
        $customer = Auth::guard('customer')->user();
        return Excel::download(new ExpensesExport($customer->client_id, null, null, $customer->id), 'expenses.xlsx');
    }

    public function exportTransactions()
    {
        $customer = Auth::guard('customer')->user();
        return Excel::download(new TransactionsExport($customer->client_id, null, null, $customer->id), 'transactions.xlsx');
    }
}
