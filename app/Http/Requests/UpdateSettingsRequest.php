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
            'system_name' => 'nullable|string|max:120',
            'system_icon' => 'nullable|image|max:2048',
            'favicon' => 'nullable|image|max:1024',
        ];
    }
}
