<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCurrencyRequest;
use App\Models\Currency;
use App\Models\Expense;
use App\Models\Transaction;
use Illuminate\Support\Facades\Auth;

/**
 * Currency management. There is no page of its own — the list is rendered inside
 * Settings (see SettingsController::edit), so this controller only handles the
 * writes and redirects back there.
 *
 * Two kinds of row exist: the global system currencies (`client_id` null, shared
 * by every workspace) and custom ones a workspace added for itself.
 */
class CurrencyController extends Controller
{
    /**
     * A workspace may write to its own currencies and to the shared system rows
     * (whose rate is editable); everything else belongs to another workspace.
     */
    private function authorizeWrite(Currency $currency): void
    {
        abort_unless(
            $currency->client_id === null || $currency->client_id === Auth::user()->client_id,
            403,
        );
    }

    public function store(StoreCurrencyRequest $request)
    {
        $data = $request->validated();
        $data['client_id'] = Auth::user()->client_id;

        Currency::create($data);

        return redirect()->route('settings.edit')->with('success', 'flash.currencyCreated');
    }

    public function update(StoreCurrencyRequest $request, Currency $currency)
    {
        $this->authorizeWrite($currency);

        $data = $request->validated();

        // USD and IQD are fixed by the system: the rate may move, the name may not.
        // StoreCurrencyRequest already rejects a renamed system currency, but drop
        // the field here too so nothing can slip through another call path.
        if ($currency->is_system) {
            unset($data['name']);
        }

        $currency->update($data);

        return redirect()->route('settings.edit')->with('success', 'flash.currencyUpdated');
    }

    public function destroy(Currency $currency)
    {
        $this->authorizeWrite($currency);

        // USD and IQD are shared by every workspace and must always exist — the UI
        // hides the delete action for them, so reaching here means a hand-crafted
        // request.
        if ($currency->is_system) {
            return redirect()->route('settings.edit')->with('error', 'flash.currencySystem');
        }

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
