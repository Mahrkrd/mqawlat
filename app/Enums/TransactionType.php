<?php

namespace App\Enums;

/**
 * The two transaction types the system supports, hard-coded in the application.
 *
 * These deliberately do NOT live in the database. The whole app reasons about
 * money through the operation sign ('+' credits the customer, '-' debits them),
 * so an arbitrary third type would have no defined meaning in balances,
 * dashboards, reports or exports. Keeping them as an enum makes that guarantee
 * structural: there is no table to add rows to, nothing to rename, nothing to
 * soft-delete, and no per-workspace duplication.
 *
 * Transactions store the case value directly in `transactions.type`.
 */
enum TransactionType: string
{
    case Deposit = 'deposit';
    case Withdrawal = 'withdrawal';

    /** Sign this type applies to a customer's balance. */
    public function operation(): string
    {
        return match ($this) {
            self::Deposit => '+',
            self::Withdrawal => '-',
        };
    }

    /** Multiplier form of {@see operation()}, for summing balances. */
    public function sign(): int
    {
        return $this === self::Deposit ? 1 : -1;
    }

    /**
     * i18n key for the human-readable label. The frontend already translates
     * `transactions.deposit` / `transactions.withdrawal`.
     */
    public function labelKey(): string
    {
        return 'transactions.'.$this->value;
    }

    /** @return array<int, string> the two valid column values */
    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }

    /** Cases shaped for a frontend <select>, in display order. */
    public static function options(): array
    {
        return array_map(fn (self $case) => [
            'value' => $case->value,
            'operation' => $case->operation(),
            'label_key' => $case->labelKey(),
        ], self::cases());
    }
}
