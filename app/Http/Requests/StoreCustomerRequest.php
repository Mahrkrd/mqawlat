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
        // Every customer must have a portal login. The email is always
        // required (and unique); the password is required when creating a new
        // customer, but optional when editing (blank = keep current password).
        $isCreate = $this->isMethod('post');

        return [
            'name' => 'required|string|max:120',
            'phone' => 'nullable|string|max:60',
            'address' => 'nullable|string|max:60',
            'rep' => 'nullable|string|max:120',
            'login_email' => [
                'required',
                'email',
                'max:60',
                Rule::unique('customers', 'login_email')->ignore($this->route('customer')?->id),
            ],
            'login_password' => [$isCreate ? 'required' : 'nullable', 'string', 'min:8'],
        ];
    }
}
