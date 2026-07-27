<?php

use App\Models\Currency;
use App\Models\TransactionType;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * Backfills the fixed reference data every workspace is guaranteed to have.
 *
 * USD/IQD and Deposit/Withdrawal are now system-owned: they cannot be deleted
 * and their names cannot be changed. Workspaces provisioned before that rule
 * existed may have deleted or renamed them, so restore soft-deleted rows and
 * create anything still missing. Existing rates and any extra currencies the
 * workspace added are left untouched.
 */
return new class extends Migration
{
    public function up(): void
    {
        foreach (DB::table('clients')->pluck('id') as $clientId) {
            $this->restoreOrCreate('currencies', $clientId, Currency::SYSTEM, 'rate');
            $this->restoreOrCreate('transaction_types', $clientId, TransactionType::SYSTEM, 'operation');
        }
    }

    public function down(): void
    {
        // Nothing to undo: this only restores rows that should always exist.
    }

    /**
     * @param  array<string, mixed>  $defaults  canonical name => value for $valueColumn
     */
    private function restoreOrCreate(string $table, int $clientId, array $defaults, string $valueColumn): void
    {
        foreach ($defaults as $name => $value) {
            $existing = DB::table($table)
                ->where('client_id', $clientId)
                ->whereRaw('UPPER(TRIM(name)) = ?', [strtoupper($name)])
                ->first();

            if ($existing) {
                // Present but soft-deleted: bring it back rather than duplicating.
                if ($existing->deleted_at !== null) {
                    DB::table($table)->where('id', $existing->id)->update([
                        'deleted_at' => null,
                        'updated_at' => now(),
                    ]);
                }

                continue;
            }

            DB::table($table)->insert([
                'client_id' => $clientId,
                'name' => $name,
                $valueColumn => $value,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
};
