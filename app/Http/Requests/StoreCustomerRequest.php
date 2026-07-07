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
        $customerId = $this->route('customer')?->id;
        $isUpdate = $customerId !== null;

        return [
            'name' => 'required|string|max:120',
            'phone' => 'nullable|string|max:60',
            'address' => 'nullable|string|max:60',
            'rep' => 'nullable|string|max:120',
            // Every customer gets a login account, so an email is always required.
            // It must be globally unique across every login in the system: all
            // customers AND all users (including the Super Admin).
            'login_email' => [
                'required', 'email', 'max:60',
                new UniqueLoginEmail(ignoreCustomerId: $customerId),
            ],
            // Required when creating the account; on update it may be left blank
            // to keep the existing password (CustomerController::update unsets it).
            'login_password' => [$isUpdate ? 'nullable' : 'required', 'string', 'min:8'],
        ];
    }
}
