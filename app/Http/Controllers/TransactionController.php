<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTransactionRequest;
use App\Models\Transaction;
use App\Models\TransactionType;
use App\Models\Customer;
use App\Models\Currency;
use App\Exports\TransactionsExport;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class TransactionController extends Controller
{
    private function generateRef(): string
    {
        // `transactions.ref` is GLOBALLY unique (not per-client) and soft-deleted
        // rows keep their ref reserved. A per-client COUNT()+1 collides across
        // workspaces (every client's first transaction would be "TRX-00001") and
        // after deletes, so derive the next number from the global max ref and
        // walk forward until we hit one that isn't already taken. (The query
        // builder ignores the soft-delete scope, so trashed refs are counted too.)
        $lastNumber = (int) DB::table('transactions')
            ->where('ref', 'like', 'TRX-%')
            ->selectRaw("MAX(CAST(SUBSTRING(ref, 5) AS UNSIGNED)) as n")
            ->value('n');

        do {
            $lastNumber++;
            $ref = 'TRX-' . str_pad($lastNumber, 5, '0', STR_PAD_LEFT);
        } while (DB::table('transactions')->where('ref', $ref)->exists());

        return $ref;
    }

    public function index(Request $request)
    {
        $transactions = $this->scopeViewable(Transaction::query())
            ->with(['transactionType', 'currency', 'customer'])
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->string('search')->toString();

                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('ref', 'like', "%{$search}%")
                        ->orWhereHas('customer', fn($customerQuery) => $customerQuery->where('name', 'like', "%{$search}%"));
                });
            })
            ->when($request->filled('type_id'), fn($query) => $query->where('transaction_type_id', $request->integer('type_id')))
            ->when($request->filled('currency_id'), fn($query) => $query->where('currency_id', $request->integer('currency_id')))
            ->when($request->filled('customer_id'), fn($query) => $query->where('customer_id', $request->integer('customer_id')))
            ->when($request->from, fn($q, $d) => $q->where('transaction_date', '>=', $d))
            ->when($request->to, fn($q, $d) => $q->where('transaction_date', '<=', $d))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('transactions/index', [
            'transactions' => $transactions,
            'currencies' => $this->scopeViewable(Currency::query())->get(),
            'customers' => $this->scopeViewable(Customer::query())->select('id', 'name')->get(),
            'transactionTypes' => $this->scopeViewable(TransactionType::query())->get(),
            'filters' => $request->only('search', 'type_id', 'currency_id', 'customer_id', 'from', 'to'),
        ]);
    }

    public function create()
    {
        $clientId = Auth::user()->client_id;
        return Inertia::render('transactions/create', [
            'customers' => Customer::where('client_id', $clientId)->select('id', 'name')->get(),
            'transactionTypes' => TransactionType::where('client_id', $clientId)->get(),
            'currencies' => Currency::where('client_id', $clientId)->get(),
        ]);
    }

    public function store(StoreTransactionRequest $request)
    {
        $data = $request->validated();
        $data['client_id'] = Auth::user()->client_id;
        $data['ref'] = $this->generateRef();

        Transaction::create($data);

        return redirect()->route('transactions.index')->with('success', 'flash.transactionCreated');
    }

    public function edit(Transaction $transaction)
    {
        abort_unless($transaction->client_id === Auth::user()->client_id, 403);
        $clientId = Auth::user()->client_id;

        return Inertia::render('transactions/edit', [
            'transaction' => $transaction->load(['transactionType', 'currency', 'customer']),
            'customers' => Customer::where('client_id', $clientId)->select('id', 'name')->get(),
            'transactionTypes' => TransactionType::where('client_id', $clientId)->get(),
            'currencies' => Currency::where('client_id', $clientId)->get(),
        ]);
    }

    public function update(StoreTransactionRequest $request, Transaction $transaction)
    {
        abort_unless($transaction->client_id === Auth::user()->client_id, 403);
        $transaction->update($request->validated());
        return redirect()->route('transactions.index')->with('success', 'flash.transactionUpdated');
    }

    public function destroy(Transaction $transaction)
    {
        abort_unless($transaction->client_id === Auth::user()->client_id, 403);
        $transaction->delete();
        return redirect()->route('transactions.index')->with('success', 'flash.transactionDeleted');
    }

    public function export(Request $request)
    {
        return Excel::download(new TransactionsExport($this->viewableClientId(), $request->from, $request->to), 'transactions.xlsx');
    }
}
