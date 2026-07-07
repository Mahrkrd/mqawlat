<?php

namespace App\Http\Requests;

use App\Rules\UniqueLoginEmail;
use Illuminate\Foundation\Http\FormRequest;

class StoreCustomerRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        // Every customer must have a portal login. The email is always required
        // and globally unique across every login in the system (all customers
        // AND all users, including the Super Admin). The password is required
        // when creating a new customer, but optional when editing (blank = keep
        // the current password; CustomerController::update unsets it if empty).
        $customerId = $this->route('customer')?->id;
        $isUpdate = $customerId !== null;

        return [
            'name' => 'required|string|max:120',
            'phone' => 'nullable|string|max:60',
            'address' => 'nullable|string|max:60',
            'rep' => 'nullable|string|max:120',
            'login_email' => [
                'required', 'email', 'max:60',
                new UniqueLoginEmail(ignoreCustomerId: $customerId),
            ],
            'login_password' => [$isUpdate ? 'nullable' : 'required', 'string', 'min:8'],
        ];
    }
}
