<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreExpenseRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => 'nullable|string|max:200',
            'category' => 'required|string|max:255',
            'amount' => 'required|numeric|min:0',
            'currency_id' => 'required|exists:currencies,id',
            'customer_id' => 'required|exists:customers,id',
            'date' => 'nullable|date',
            'photo' => 'nullable|image|max:5120',
        ];
    }
}
