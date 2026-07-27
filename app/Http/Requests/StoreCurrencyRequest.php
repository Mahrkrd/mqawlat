<?php

namespace App\Http\Requests;

use App\Models\Currency;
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
        // A name must be unique among the currencies this workspace can actually
        // see: its own custom ones plus the global system rows (client_id null).
        // Soft-deleted rows are ignored so a deleted name can be re-added.
        $currency = $this->route('currency');

        return [
            'name' => [
                'required', 'string', 'max:30',
                Rule::unique('currencies', 'name')
                    ->where(fn ($query) => $query
                        ->where(fn ($scope) => $scope
                            ->where('client_id', Auth::user()->client_id)
                            ->orWhereNull('client_id'))
                        ->whereNull('deleted_at'))
                    ->ignore($currency?->id),
                // USD and IQD are fixed: they can't be renamed, and a new currency
                // can't claim one of their names (every workspace already has both).
                function (string $attribute, mixed $value, callable $fail) use ($currency) {
                    if ($currency?->is_system && ! $currency->isSameSystemName($value)) {
                        $fail(__('This currency is fixed by the system and cannot be renamed.'));
                    }

                    if (! $currency && Currency::isSystemName($value)) {
                        $fail(__('This currency name is reserved by the system.'));
                    }
                },
            ],
            'rate' => 'required|numeric|min:0',
        ];
    }
}
