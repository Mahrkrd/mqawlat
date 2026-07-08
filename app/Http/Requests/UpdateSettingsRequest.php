<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSettingsRequest extends FormRequest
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
            'email' => 'nullable|email|max:60',
            'address' => 'nullable|string|max:220',
            'system_name' => 'nullable|string|max:120',
            'system_icon' => 'nullable|image|max:2048',
            'favicon' => 'nullable|image|max:1024',
        ];
    }
}
