<?php

namespace App\Exports;

use App\Models\Expense;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class ExpensesExport implements FromQuery, WithHeadings, WithMapping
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
        $query = Expense::query()
            ->when($this->clientId !== null, fn ($q) => $q->where('client_id', $this->clientId))
            ->with(['category', 'currency', 'customer']);

        if ($this->customerId) {
            $query->where('customer_id', $this->customerId);
        }
        if ($this->from) {
            $query->where('date', '>=', $this->from);
        }
        if ($this->to) {
            $query->where('date', '<=', $this->to);
        }

        return $query;
    }

    public function headings(): array
    {
        return ['معرف', 'العميل', 'وصف المصروف', 'الفئة', 'العملة', 'المبلغ', 'التاريخ', 'ملاحظة'];
    }

    public function map($expense): array
    {
        return [
            $expense->id,
            $expense->customer?->name ?? '-',
            $expense->title ?? '-',
            $expense->category?->name ?? '-',
            $expense->currency?->name ?? '-',
            $expense->amount,
            $expense->date?->format('Y-m-d') ?? '-',
            $expense->note ?? '-',
        ];
    }
}
