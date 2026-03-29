<?php

use App\Http\Controllers\Auth\CustomerAuthController;
use App\Http\Controllers\CurrencyController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ExpenseCategoryController;
use App\Http\Controllers\ExpenseController;
use App\Http\Controllers\InvoiceController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\SettingsController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\CustomerPortalController;
use Illuminate\Support\Facades\Route;

// Admin portal (authenticated users via Fortify)
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    Route::resource('customers', CustomerController::class);

    Route::resource('invoices', InvoiceController::class);
    Route::get('invoices/{invoice}/print', [InvoiceController::class, 'print'])->name('invoices.print');
    Route::get('invoices/{invoice}/transaction-print', [InvoiceController::class, 'transactionPrint'])->name('invoices.transaction-print');

    Route::resource('expenses', ExpenseController::class)->except(['show']);
    Route::get('expenses-export', [ExpenseController::class, 'export'])->name('expenses.export');

    Route::resource('expense-categories', ExpenseCategoryController::class)->except(['show']);

    Route::resource('transactions', TransactionController::class)->except(['show']);
    Route::get('transactions-export', [TransactionController::class, 'export'])->name('transactions.export');

    Route::get('reports', [ReportController::class, 'index'])->name('reports.index');

    Route::get('settings', [SettingsController::class, 'edit'])->name('settings.edit');
    Route::post('settings', [SettingsController::class, 'update'])->name('settings.update');

    Route::resource('users', UserController::class)->except(['show']);
    Route::resource('currencies', CurrencyController::class)->except(['show']);
});

// Customer portal
Route::prefix('portal')->name('portal.')->group(function () {
    Route::get('login', [CustomerAuthController::class, 'create'])->name('login');
    Route::post('login', [CustomerAuthController::class, 'store'])->name('login.store');

    Route::middleware(['auth:customer'])->group(function () {
        Route::post('logout', [CustomerAuthController::class, 'destroy'])->name('logout');
        Route::get('dashboard', [CustomerPortalController::class, 'index'])->name('dashboard');
        Route::get('expenses-export', [CustomerPortalController::class, 'exportExpenses'])->name('expenses.export');
        Route::get('transactions-export', [CustomerPortalController::class, 'exportTransactions'])->name('transactions.export');
    });
});
