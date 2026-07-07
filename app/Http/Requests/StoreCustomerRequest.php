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
<<<<<<< HEAD
        // Every customer must have a portal login. The email is always
        // required (and unique); the password is required when creating a new
        // customer, but optional when editing (blank = keep current password).
        $isCreate = $this->isMethod('post');
=======
        $customerId = $this->route('customer')?->id;
<<<<<<< HEAD
        $isUpdate = $customerId !== null;
=======
>>>>>>> a9fd9ad4fb5ca635f04f854c690c32e9cea5d3b1
>>>>>>> 54cbb58fa48ab20ac487408173ebe8467362e35b

        return [
            'name' => 'required|string|max:120',
            'phone' => 'nullable|string|max:60',
            'address' => 'nullable|string|max:60',
            'rep' => 'nullable|string|max:120',
<<<<<<< HEAD
            // Every customer gets a login account, so an email is always required.
            // It must be globally unique across every login in the system: all
            // customers AND all users (including the Super Admin).
=======
<<<<<<< HEAD
            'login_email' => [
                'required',
                'email',
                'max:60',
                Rule::unique('customers', 'login_email')->ignore($this->route('customer')?->id),
            ],
            'login_password' => [$isCreate ? 'required' : 'nullable', 'string', 'min:8'],
=======
            // A login email must be globally unique across every login in the
            // system: all customers AND all users (including the Super Admin).
>>>>>>> 54cbb58fa48ab20ac487408173ebe8467362e35b
            'login_email' => [
                'required', 'email', 'max:60',
                new UniqueLoginEmail(ignoreCustomerId: $customerId),
            ],
<<<<<<< HEAD
            // Required when creating the account; on update it may be left blank
            // to keep the existing password (CustomerController::update unsets it).
            'login_password' => [$isUpdate ? 'nullable' : 'required', 'string', 'min:8'],
=======
            'login_password' => ['nullable', 'string', 'min:8', 'required_with:login_email'],
>>>>>>> a9fd9ad4fb5ca635f04f854c690c32e9cea5d3b1
>>>>>>> 54cbb58fa48ab20ac487408173ebe8467362e35b
        ];
    }
}
