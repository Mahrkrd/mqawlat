<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;

class StoreCurrencyRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        // Currencies are per-workspace reference data, so the name only has to be
        // unique within the current client (two workspaces may both have a "USD").
        // Soft-deleted rows are ignored so a deleted name can be re-added.
        $currencyId = $this->route('currency')?->id;

        return [
            'name' => [
                'required', 'string', 'max:30',
                Rule::unique('currencies', 'name')
                    ->where(fn ($query) => $query
                        ->where('client_id', Auth::user()->client_id)
                        ->whereNull('deleted_at'))
                    ->ignore($currencyId),
            ],
            'rate' => 'required|numeric|min:0',
        ];
    }
}
