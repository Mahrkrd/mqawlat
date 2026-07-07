<?php

use App\Http\Controllers\Auth\CustomerAuthController;
use App\Http\Controllers\CurrencyController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\CustomerPortalController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ExpenseCategoryController;
use App\Http\Controllers\ExpenseController;
use App\Http\Controllers\InvoiceController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\SettingsController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

// Admin portal (authenticated staff via Fortify, `web` guard).
//
// Access is split into three role tiers:
//   WRITE (role:admin|user)             — create/update/delete of business data; Super Admin blocked.
//   READ  (role:super_admin|admin|user) — Super Admin is read-only, so it may only reach
//                                         GET/index/show + read-only exports & prints.
//   USERS (role:super_admin)            — staff/admin account management; only the Super Admin.
//
// The WRITE group is declared before READ on purpose: because a resource is split
// across two groups, the static `create` / `{model}/edit` routes must be registered
// *before* the `{model}` show wildcard — otherwise `/customers/create` would be
// captured by `customers/{customer}` and fail as an unknown model.
Route::middleware(['auth', 'verified'])->group(function () {

    // ---------------------------------------------------------------------
    // WRITE — Admin + user only (Super Admin is read-only → 403 here)
    // ---------------------------------------------------------------------
    Route::middleware('role:admin|user')->group(function () {
        Route::resource('customers', CustomerController::class)->except(['index', 'show']);

        Route::resource('invoices', InvoiceController::class)->except(['index', 'show']);

        Route::resource('expenses', ExpenseController::class)->only(['create', 'store', 'edit', 'update', 'destroy']);

        Route::resource('expense-categories', ExpenseCategoryController::class)->only(['create', 'store', 'edit', 'update', 'destroy']);

        Route::resource('transactions', TransactionController::class)->only(['create', 'store', 'edit', 'update', 'destroy']);

        Route::resource('currencies', CurrencyController::class)->only(['create', 'store', 'edit', 'update', 'destroy']);

        Route::post('settings', [SettingsController::class, 'update'])->name('settings.update');
    });

    // ---------------------------------------------------------------------
    // READ — business data. Admin + user see their own workspace; the Super
    // Admin is a read-only observer over ALL workspaces combined.
    // ---------------------------------------------------------------------
    Route::middleware('role:super_admin|admin|user')->group(function () {
        Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

        Route::resource('customers', CustomerController::class)->only(['index', 'show']);

        Route::get('invoices/{invoice}/print', [InvoiceController::class, 'print'])->name('invoices.print');
        Route::get('invoices/{invoice}/transaction-print', [InvoiceController::class, 'transactionPrint'])->name('invoices.transaction-print');
        Route::resource('invoices', InvoiceController::class)->only(['index', 'show']);

        Route::get('expenses/export', [ExpenseController::class, 'export'])->name('expenses.export');
        Route::resource('expenses', ExpenseController::class)->only(['index']);

        Route::resource('expense-categories', ExpenseCategoryController::class)->only(['index']);

        Route::get('transactions/export', [TransactionController::class, 'export'])->name('transactions.export');
        Route::resource('transactions', TransactionController::class)->only(['index']);

        Route::resource('currencies', CurrencyController::class)->only(['index']);

        Route::get('reports', [ReportController::class, 'index'])->name('reports.index');
    });

    // Settings belong to a workspace, so only Admin/user (who own one) may view
    // them — the workspace-less Super Admin does not.
    Route::middleware('role:admin|user')->group(function () {
        Route::get('settings', [SettingsController::class, 'edit'])->name('settings.edit');
    });

    // ---------------------------------------------------------------------
    // USERS (staff/admin account management) — Super Admin only
    // ---------------------------------------------------------------------
    Route::middleware('role:super_admin')->group(function () {
        // Super Admin manages every account: list, create, edit and delete.
        Route::resource('users', UserController::class)->only(['index', 'create', 'store', 'edit', 'update', 'destroy']);
    });
});

// Customer portal (separate `customer` guard — fully isolated from the admin app).
// Login is unified at `/login` (see FortifyServiceProvider): the single staff/
// customer form authenticates portal customers on the `customer` guard. The old
// `/portal/login` URL now just funnels to that one page.
Route::prefix('portal')->name('portal.')->group(function () {
    Route::redirect('login', '/login')->name('login');

    Route::middleware(['auth:customer'])->group(function () {
        Route::post('logout', [CustomerAuthController::class, 'destroy'])->name('logout');
        Route::get('dashboard', [CustomerPortalController::class, 'index'])->name('dashboard');
        Route::get('expenses/export', [CustomerPortalController::class, 'exportExpenses'])->name('expenses.export');
        Route::get('transactions/export', [CustomerPortalController::class, 'exportTransactions'])->name('transactions.export');
    });
});
