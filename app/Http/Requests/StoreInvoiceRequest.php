<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreInvoiceRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'customer_id' => 'required|exists:customers,id',
            'date' => 'nullable|date',
            'company_rep' => 'nullable|string|max:120',
            'driver_name' => 'nullable|string|max:120',
            'car_plate' => 'nullable|string|max:60',
            'manifest_number' => 'nullable|string|max:60',
            'product_type' => 'nullable|string|max:120',
            'fee_customs' => 'nullable|numeric|min:0',
            'fee_export_price' => 'nullable|numeric|min:0',
            'fee_declaration' => 'nullable|numeric|min:0',
            'fee_worker' => 'nullable|numeric|min:0',
            'fee_sgs' => 'nullable|numeric|min:0',
            'fee_discovery' => 'nullable|numeric|min:0',
            'fee_name_change' => 'nullable|numeric|min:0',
            'fee_discovery_tasreha' => 'nullable|numeric|min:0',
            'fee_other' => 'nullable|numeric|min:0',
            'fee_customs_penalty' => 'nullable|numeric|min:0',
            'fee_dp' => 'nullable|numeric|min:0',
            'currency_id' => 'nullable|exists:currencies,id',
            'payment_status' => 'required|in:paid,unpaid',
        ];
    }
}
