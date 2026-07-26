<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCurrencyRequest;
use App\Models\Currency;
use App\Models\Expense;
use App\Models\Transaction;
use Illuminate\Support\Facades\Auth;

/**
 * Per-workspace currency management. There is no page of its own — the list is
 * rendered inside Settings (see SettingsController::edit), so this controller
 * only handles the writes and redirects back there.
 */
class CurrencyController extends Controller
{
    public function store(StoreCurrencyRequest $request)
    {
        $data = $request->validated();
        $data['client_id'] = Auth::user()->client_id;

        Currency::create($data);

        return redirect()->route('settings.edit')->with('success', 'flash.currencyCreated');
    }

    public function update(StoreCurrencyRequest $request, Currency $currency)
    {
        abort_unless($currency->client_id === Auth::user()->client_id, 403);

        $currency->update($request->validated());

        return redirect()->route('settings.edit')->with('success', 'flash.currencyUpdated');
    }

    public function destroy(Currency $currency)
    {
        abort_unless($currency->client_id === Auth::user()->client_id, 403);

        // Transactions and expenses point at a currency by id. Soft-deleting one
        // that is still referenced would leave those records showing a blank
        // currency (the relation is filtered by the soft-delete scope), so block
        // the delete while anything still uses it.
        $inUse = Transaction::where('currency_id', $currency->id)->exists()
            || Expense::where('currency_id', $currency->id)->exists();

        if ($inUse) {
            return redirect()->route('settings.edit')->with('error', 'flash.currencyInUse');
        }

        $currency->delete();

        return redirect()->route('settings.edit')->with('success', 'flash.currencyDeleted');
    }
}
