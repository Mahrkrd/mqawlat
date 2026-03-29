<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Invoice extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'client_id',
        'customer_id',
        'ref',
        'date',
        'company_rep',
        'driver_name',
        'car_plate',
        'manifest_number',
        'product_type',
        'fee_customs',
        'fee_export_price',
        'fee_declaration',
        'fee_worker',
        'fee_sgs',
        'fee_discovery',
        'fee_name_change',
        'fee_discovery_tasreha',
        'fee_other',
        'fee_customs_penalty',
        'fee_dp',
        'total_price',
        'currency_id',
        'payment_status',
    ];

    protected function casts(): array
    {
        return [
            'date' => 'date',
            'fee_customs' => 'decimal:2',
            'fee_export_price' => 'decimal:2',
            'fee_declaration' => 'decimal:2',
            'fee_worker' => 'decimal:2',
            'fee_sgs' => 'decimal:2',
            'fee_discovery' => 'decimal:2',
            'fee_name_change' => 'decimal:2',
            'fee_discovery_tasreha' => 'decimal:2',
            'fee_other' => 'decimal:2',
            'fee_customs_penalty' => 'decimal:2',
            'fee_dp' => 'decimal:2',
            'total_price' => 'decimal:2',
        ];
    }

    public static function feeFields(): array
    {
        return [
            'fee_customs',
            'fee_export_price',
            'fee_declaration',
            'fee_worker',
            'fee_sgs',
            'fee_discovery',
            'fee_name_change',
            'fee_discovery_tasreha',
            'fee_other',
            'fee_customs_penalty',
            'fee_dp',
        ];
    }

    protected static function booted(): void
    {
        static::saving(function (Invoice $invoice) {
            $invoice->total_price = collect(static::feeFields())
                ->sum(fn(string $field) => (float) $invoice->{$field});
        });
    }

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    public function client(): BelongsTo
    {
        return $this->belongsTo(Client::class);
    }

    public function currency(): BelongsTo
    {
        return $this->belongsTo(Currency::class);
    }

    public function transactions(): HasMany
    {
        return $this->hasMany(Transaction::class);
    }
}
