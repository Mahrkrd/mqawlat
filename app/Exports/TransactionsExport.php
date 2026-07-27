<?php

namespace App\Exports;

use App\Models\Transaction;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class TransactionsExport implements FromQuery, WithHeadings, WithMapping
{
    public function __construct(
        protected ?int $clientId,
        protected ?string $from = null,
        protected ?string $to = null,
        protected ?int $customerId = null,
    ) {}

    public function query()
    {
        // A null clientId means "all workspaces" (Super Admin read-only export).
        $query = Transaction::query()
            ->when($this->clientId !== null, fn ($q) => $q->where('client_id', $this->clientId))
            ->with(['currency', 'customer']);

        if ($this->customerId) {
            $query->where('customer_id', $this->customerId);
        }
        if ($this->from) {
            $query->where('transaction_date', '>=', $this->from);
        }
        if ($this->to) {
            $query->where('transaction_date', '<=', $this->to);
        }

        return $query;
    }

    public function headings(): array
    {
        return ['رقم المعاملة', 'العميل', 'المبلغ', 'العملة', 'نوع العملية', 'التاريخ'];
    }

    public function map($transaction): array
    {
        return [
            $transaction->ref,
            $transaction->customer?->name ?? '-',
            $transaction->amount,
            $transaction->currency?->name ?? '-',
            // Type is a hard-coded enum; translate its English name the same way
            // the rest of this Arabic export does.
            $transaction->type ? __($transaction->type->name) : '-',
            $transaction->transaction_date?->format('Y-m-d') ?? '-',
        ];
    }
}
