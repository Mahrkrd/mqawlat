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
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;
use Spatie\Image\Image;
use Spatie\Image\Enums\Fit;

class ExpenseController extends Controller
{
    public function index(Request $request)
    {
        $expenses = $this->scopeViewable(Expense::query())
            ->with(['category', 'currency', 'customer'])
            ->when($request->search, fn($q, $s) => $q->where('title', 'like', "%{$s}%"))
            ->when($request->category, fn($q, $c) => $q->whereHas('category', fn($q) => $q->where('name', 'like', "%{$c}%")))
            ->when($request->currency_id, fn($q, $c) => $q->where('currency_id', $c))
            ->when($request->customer_id, fn($q, $c) => $q->where('customer_id', $c))
            ->when($request->from, fn($q, $d) => $q->where('date', '>=', $d))
            ->when($request->to, fn($q, $d) => $q->where('date', '<=', $d))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('expenses/index', [
            'expenses' => $expenses,
            'currencies' => $this->scopeViewable(Currency::query())->get(),
            'customers' => $this->scopeViewable(Customer::query())->select('id', 'name')->get(),
            'filters' => $request->only('search', 'category', 'currency_id', 'customer_id', 'from', 'to'),
        ]);
    }

    public function create()
    {
        $clientId = Auth::user()->client_id;
        return Inertia::render('expenses/create', [
            'customers' => Customer::where('client_id', $clientId)->select('id', 'name')->get(),
            'currencies' => Currency::where('client_id', $clientId)->get(),
        ]);
    }

    public function store(StoreExpenseRequest $request)
    {
        $data = $request->validated();
        $data['client_id'] = Auth::user()->client_id;
        $data['category_id'] = $this->resolveCategoryId($data['client_id'], $data['category']);
        unset($data['category']);

        if ($request->hasFile('photo')) {
            $data['photo'] = $this->storeAndOptimizePhoto($request->file('photo'), $data['client_id']);
        }

        Expense::create($data);

        return redirect()->route('expenses.index')->with('success', 'flash.expenseCreated');
    }

    public function edit(Expense $expense)
    {
        abort_unless($expense->client_id === Auth::user()->client_id, 403);
        $clientId = Auth::user()->client_id;

        return Inertia::render('expenses/edit', [
            'expense' => $expense->load(['category', 'currency', 'customer']),
            'customers' => Customer::where('client_id', $clientId)->select('id', 'name')->get(),
            'currencies' => Currency::where('client_id', $clientId)->get(),
        ]);
    }

    public function update(StoreExpenseRequest $request, Expense $expense)
    {
        abort_unless($expense->client_id === Auth::user()->client_id, 403);

        $data = $request->validated();
        $data['category_id'] = $this->resolveCategoryId($expense->client_id, $data['category']);
        unset($data['category']);

        if ($request->hasFile('photo')) {
            // Delete old photo
            if ($expense->photo) {
                Storage::disk('public')->delete($expense->photo);
            }
            $data['photo'] = $this->storeAndOptimizePhoto($request->file('photo'), $expense->client_id);
        }

        $expense->update($data);
        return redirect()->route('expenses.index')->with('success', 'flash.expenseUpdated');
    }

    private function resolveCategoryId(int $clientId, string $categoryName): int
    {
        $name = trim($categoryName);

        // ExpenseCategory soft-deletes, so a plain firstOrCreate ignores a
        // trashed row of the same name and would create a duplicate. Look
        // through trashed rows too and restore instead of duplicating.
        $category = ExpenseCategory::withTrashed()
            ->firstOrCreate(['client_id' => $clientId, 'name' => $name]);

        if ($category->trashed()) {
            $category->restore();
        }

        return $category->id;
    }

    public function destroy(Expense $expense)
    {
        abort_unless($expense->client_id === Auth::user()->client_id, 403);
        if ($expense->photo) {
            Storage::disk('public')->delete($expense->photo);
        }
        $expense->delete();
        return redirect()->route('expenses.index')->with('success', 'flash.expenseDeleted');
    }

    public function export(Request $request)
    {
        return Excel::download(new ExpensesExport($this->viewableClientId(), $request->from, $request->to), 'expenses.xlsx');
    }

    private function storeAndOptimizePhoto($file, int $clientId): string
    {
        $path = $file->store("clients/{$clientId}/expenses", 'public');
        $fullPath = Storage::disk('public')->path($path);

        Image::load($fullPath)
            ->fit(Fit::Max, 1200, 1200)
            ->quality(80)
            ->save();

        return $path;
    }
}
