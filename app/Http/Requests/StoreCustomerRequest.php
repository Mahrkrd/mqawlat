<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreCustomerRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $customerId = $this->route('customer')?->id;

        return [
            'name' => 'required|string|max:120',
            'phone' => 'nullable|string|max:60',
            'address' => 'nullable|string|max:60',
            'rep' => 'nullable|string|max:120',
            // A login email must be globally unique across every login in the
            // system: all customers AND all users (including the Super Admin).
            'login_email' => [
                'nullable', 'email', 'max:60', 'required_with:login_password',
                Rule::unique('customers', 'login_email')->ignore($customerId),
                Rule::unique('users', 'email'),
            ],
            'login_password' => ['nullable', 'string', 'min:8', 'required_with:login_email'],
        ];
    }
}
