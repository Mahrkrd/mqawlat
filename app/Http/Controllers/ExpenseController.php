<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreExpenseRequest;
use App\Models\Expense;
use App\Models\ExpenseCategory;
use App\Models\Customer;
use App\Models\Currency;
use App\Exports\ExpensesExport;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class ExpenseController extends Controller
{
    public function index(Request $request)
    {
        $clientId = Auth::user()->client_id;

        $expenses = Expense::where('client_id', $clientId)
            ->with(['category', 'currency', 'customer'])
            ->when($request->search, fn($q, $s) => $q->where('title', 'like', "%{$s}%"))
            ->when($request->category_id, fn($q, $c) => $q->where('category_id', $c))
            ->when($request->currency_id, fn($q, $c) => $q->where('currency_id', $c))
            ->when($request->from, fn($q, $d) => $q->where('date', '>=', $d))
            ->when($request->to, fn($q, $d) => $q->where('date', '<=', $d))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('expenses/index', [
            'expenses' => $expenses,
            'categories' => ExpenseCategory::where('client_id', $clientId)->get(),
            'currencies' => Currency::all(),
            'customers' => Customer::where('client_id', $clientId)->select('id', 'name')->get(),
            'filters' => $request->only('search', 'category_id', 'currency_id', 'from', 'to'),
        ]);
    }

    public function create()
    {
        $clientId = Auth::user()->client_id;
        return Inertia::render('expenses/create', [
            'categories' => ExpenseCategory::where('client_id', $clientId)->get(),
            'customers' => Customer::where('client_id', $clientId)->select('id', 'name')->get(),
            'currencies' => Currency::all(),
        ]);
    }

    public function store(StoreExpenseRequest $request)
    {
        $data = $request->validated();
        $data['client_id'] = Auth::user()->client_id;

        Expense::create($data);

        return redirect()->route('expenses.index')->with('success', 'تم إضافة المصروف بنجاح');
    }

    public function edit(Expense $expense)
    {
        abort_unless($expense->client_id === Auth::user()->client_id, 403);
        $clientId = Auth::user()->client_id;

        return Inertia::render('expenses/edit', [
            'expense' => $expense->load(['category', 'currency', 'customer']),
            'categories' => ExpenseCategory::where('client_id', $clientId)->get(),
            'customers' => Customer::where('client_id', $clientId)->select('id', 'name')->get(),
            'currencies' => Currency::all(),
        ]);
    }

    public function update(StoreExpenseRequest $request, Expense $expense)
    {
        abort_unless($expense->client_id === Auth::user()->client_id, 403);
        $expense->update($request->validated());
        return redirect()->route('expenses.index')->with('success', 'تم تحديث المصروف بنجاح');
    }

    public function destroy(Expense $expense)
    {
        abort_unless($expense->client_id === Auth::user()->client_id, 403);
        $expense->delete();
        return redirect()->route('expenses.index')->with('success', 'تم حذف المصروف بنجاح');
    }

    public function export(Request $request)
    {
        $clientId = Auth::user()->client_id;
        return Excel::download(new ExpensesExport($clientId, $request->from, $request->to), 'expenses.xlsx');
    }
}
