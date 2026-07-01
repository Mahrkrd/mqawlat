<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCustomerRequest;
use App\Models\Customer;
use App\Models\Currency;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CustomerController extends Controller
{
    public function index(Request $request)
    {
        $clientId = Auth::user()->client_id;

        $customers = Customer::where('client_id', $clientId)
            ->when($request->search, fn($q, $s) => $q->where('name', 'like', "%{$s}%"))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('customers/index', [
            'customers' => $customers,
            'filters' => $request->only('search'),
        ]);
    }

    public function create()
    {
        return Inertia::render('customers/create');
    }

    public function store(StoreCustomerRequest $request)
    {
        $data = $request->validated();
        $data['client_id'] = Auth::user()->client_id;

        Customer::create($data);

        return redirect()->route('customers.index')->with('success', 'flash.customerCreated');
    }

    public function show(Customer $customer)
    {
        abort_unless($customer->client_id === Auth::user()->client_id, 403);

        $customer->load('client');

        $invoices = $customer->invoices()->with('currency')->latest()->paginate(10, ['*'], 'invoices_page');
        $expenses = $customer->expenses()->with(['category', 'currency'])->latest()->paginate(10, ['*'], 'expenses_page');
        $transactions = $customer->transactions()->with(['transactionType', 'currency'])->latest()->paginate(10, ['*'], 'transactions_page');

        $currencies = Currency::all();
        $balances = [];
        foreach ($currencies as $currency) {
            $deposits = $customer->transactions()->whereHas('transactionType', fn($q) => $q->where('operation', '+'))->where('currency_id', $currency->id)->sum('amount');
            $withdrawals = $customer->transactions()->whereHas('transactionType', fn($q) => $q->where('operation', '-'))->where('currency_id', $currency->id)->sum('amount');
            $totalExpenses = $customer->expenses()->where('currency_id', $currency->id)->sum('amount');
            $totalInvoices = $customer->invoices()->where('currency_id', $currency->id)->sum('total_price');
            $balances[$currency->name] = [
                'deposits' => $deposits,
                'withdrawals' => $withdrawals,
                'expenses' => $totalExpenses,
                'invoices' => $totalInvoices,
                'balance' => $deposits - $withdrawals,
            ];
        }

        return Inertia::render('customers/show', [
            'customer' => $customer,
            'invoices' => $invoices,
            'expenses' => $expenses,
            'transactions' => $transactions,
            'balances' => $balances,
        ]);
    }

    public function edit(Customer $customer)
    {
        abort_unless($customer->client_id === Auth::user()->client_id, 403);
        return Inertia::render('customers/edit', ['customer' => $customer]);
    }

    public function update(StoreCustomerRequest $request, Customer $customer)
    {
        abort_unless($customer->client_id === Auth::user()->client_id, 403);

        $data = $request->validated();
        if (empty($data['login_password'])) {
            unset($data['login_password']);
        }

        $customer->update($data);

        return redirect()->route('customers.index')->with('success', 'flash.customerUpdated');
    }

    public function destroy(Customer $customer)
    {
        abort_unless($customer->client_id === Auth::user()->client_id, 403);
        $customer->delete();
        return redirect()->route('customers.index')->with('success', 'flash.customerDeleted');
    }
}
