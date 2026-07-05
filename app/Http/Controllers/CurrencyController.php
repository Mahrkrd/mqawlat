<?php

namespace App\Http\Controllers;

use App\Models\Currency;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CurrencyController extends Controller
{
    public function index()
    {
        $currencies = Currency::where('client_id', Auth::user()->client_id)
            ->latest()
            ->paginate(15);

        return Inertia::render('currencies/index', ['currencies' => $currencies]);
    }

    public function create()
    {
        return Inertia::render('currencies/create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:30',
            'rate' => 'required|numeric|min:0',
        ]);

        $data['client_id'] = Auth::user()->client_id;

        Currency::create($data);
        return redirect()->route('currencies.index')->with('success', 'flash.currencyCreated');
    }

    public function edit(Currency $currency)
    {
        abort_unless($currency->client_id === Auth::user()->client_id, 403);

        return Inertia::render('currencies/edit', ['currency' => $currency]);
    }

    public function update(Request $request, Currency $currency)
    {
        abort_unless($currency->client_id === Auth::user()->client_id, 403);

        $data = $request->validate([
            'name' => 'required|string|max:30',
            'rate' => 'required|numeric|min:0',
        ]);

        $currency->update($data);
        return redirect()->route('currencies.index')->with('success', 'flash.currencyUpdated');
    }

    public function destroy(Currency $currency)
    {
        abort_unless($currency->client_id === Auth::user()->client_id, 403);

        $currency->delete();
        return redirect()->route('currencies.index')->with('success', 'flash.currencyDeleted');
    }
}
