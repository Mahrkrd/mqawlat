<?php

namespace App\Http\Controllers;

use App\Models\ExpenseCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ExpenseCategoryController extends Controller
{
    public function index()
    {
        $clientId = Auth::user()->client_id;
        $categories = ExpenseCategory::where('client_id', $clientId)->latest()->paginate(15);

        return Inertia::render('expense-categories/index', [
            'categories' => $categories,
        ]);
    }

    public function create()
    {
        return Inertia::render('expense-categories/create');
    }

    public function store(Request $request)
    {
        $request->validate(['name' => 'required|string|max:200']);

        ExpenseCategory::create([
            'name' => $request->name,
            'client_id' => Auth::user()->client_id,
        ]);

        return redirect()->route('expense-categories.index')->with('success', 'flash.categoryCreated');
    }

    public function edit(ExpenseCategory $expenseCategory)
    {
        abort_unless($expenseCategory->client_id === Auth::user()->client_id, 403);
        return Inertia::render('expense-categories/edit', ['category' => $expenseCategory]);
    }

    public function update(Request $request, ExpenseCategory $expenseCategory)
    {
        abort_unless($expenseCategory->client_id === Auth::user()->client_id, 403);
        $request->validate(['name' => 'required|string|max:200']);
        $expenseCategory->update(['name' => $request->name]);
        return redirect()->route('expense-categories.index')->with('success', 'flash.categoryUpdated');
    }

    public function destroy(ExpenseCategory $expenseCategory)
    {
        abort_unless($expenseCategory->client_id === Auth::user()->client_id, 403);
        $expenseCategory->delete();
        return redirect()->route('expense-categories.index')->with('success', 'flash.categoryDeleted');
    }
}
