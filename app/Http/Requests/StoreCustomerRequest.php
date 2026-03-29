<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCustomerRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => 'required|string|max:120',
            'phone' => 'nullable|string|max:60',
            'address' => 'nullable|string|max:60',
            'rep' => 'nullable|string|max:120',
            'login_email' => 'nullable|email|max:60|unique:customers,login_email,' . $this->route('customer')?->id,
            'login_password' => 'nullable|string|min:8',
        ];
    }
}
