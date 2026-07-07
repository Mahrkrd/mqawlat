<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCustomerRequest;
use App\Models\Customer;
use App\Models\Currency;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class CustomerController extends Controller
{
    public function index(Request $request)
    {
        $customers = $this->scopeViewable(Customer::query())
            ->when($request->search, fn($q, $s) => $q->where('name', 'like', "%{$s}%"))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        $balances = $this->balancesFor(
            $customers->getCollection()->pluck('id')->all()
        );

        $customers->getCollection()->transform(function (Customer $customer) use ($balances) {
            $customer->setAttribute('balances', $balances[$customer->id] ?? []);
            return $customer;
        });

        return Inertia::render('customers/index', [
            'customers' => $customers,
            'filters' => $request->only('search'),
        ]);
    }

    /**
     * Compute per-currency balances for the given customers in a fixed number
     * of queries. Balance = deposits - withdrawals - expenses - invoices.
     *
     * @param  array<int>  $customerIds
     * @return array<int, array<string, float>>  [customerId => [currencyName => balance]]
     */
    private function balancesFor(array $customerIds): array
    {
        if (empty($customerIds)) {
            return [];
        }

        $currencyNames = $this->scopeViewable(Currency::query())->pluck('name', 'id');
        $result = [];

        $add = function (int $cid, ?int $currencyId, float $delta) use (&$result, $currencyNames) {
            $name = $currencyNames[$currencyId] ?? null;
            if ($name === null) {
                return;
            }
            $result[$cid][$name] = ($result[$cid][$name] ?? 0) + $delta;
        };

        // Deposits (+) and withdrawals (-) grouped by customer, currency, operation.
        $transactions = DB::table('transactions')
            ->join('transaction_types', 'transactions.transaction_type_id', '=', 'transaction_types.id')
            ->whereIn('transactions.customer_id', $customerIds)
            ->whereNull('transactions.deleted_at')
            ->whereNull('transaction_types.deleted_at')
            ->groupBy('transactions.customer_id', 'transactions.currency_id', 'transaction_types.operation')
            ->selectRaw('transactions.customer_id as cid, transactions.currency_id as currency_id, transaction_types.operation as operation, SUM(transactions.amount) as total')
            ->get();

        foreach ($transactions as $row) {
            $sign = $row->operation === '+' ? 1 : -1;
            $add((int) $row->cid, $row->currency_id, $sign * (float) $row->total);
        }

        // Expenses reduce the balance.
        $expenses = DB::table('expenses')
            ->whereIn('customer_id', $customerIds)
            ->whereNull('deleted_at')
            ->groupBy('customer_id', 'currency_id')
            ->selectRaw('customer_id as cid, currency_id, SUM(amount) as total')
            ->get();

        foreach ($expenses as $row) {
            $add((int) $row->cid, $row->currency_id, -(float) $row->total);
        }

        // Unpaid invoices reduce the balance (they are money still owed). A
        // "paid" invoice is already settled, so it must NOT be counted as debt.
        $invoices = DB::table('invoices')
            ->whereIn('customer_id', $customerIds)
            ->whereNull('deleted_at')
            ->where('payment_status', '!=', 'paid')
            ->groupBy('customer_id', 'currency_id')
            ->selectRaw('customer_id as cid, currency_id, SUM(total_price) as total')
            ->get();

        foreach ($invoices as $row) {
            $add((int) $row->cid, $row->currency_id, -(float) $row->total);
        }

        return $result;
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
        $this->authorizeView($customer);

        $customer->load('client');

        $invoices = $customer->invoices()->with('currency')->latest()->paginate(10, ['*'], 'invoices_page');
        $expenses = $customer->expenses()->with(['category', 'currency'])->latest()->paginate(10, ['*'], 'expenses_page');
        $transactions = $customer->transactions()->with(['transactionType', 'currency'])->latest()->paginate(10, ['*'], 'transactions_page');

        $currencies = Currency::where('client_id', $customer->client_id)->get();
        $balances = [];
        foreach ($currencies as $currency) {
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
