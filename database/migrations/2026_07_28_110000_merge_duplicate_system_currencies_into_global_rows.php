<?php

use App\Models\Currency;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * Collapses the per-workspace IQD/USD copies into a single shared row each.
 *
 * Currencies were provisioned per client, so every workspace carried its own
 * duplicate IQD and USD (two more rows per signup) even though the rate is only
 * ever displayed, never used in a calculation. The system currencies now live as
 * one global row each (`client_id` = null) visible to every workspace; custom
 * per-client currencies are left untouched.
 *
 * Transactions, expenses and invoices reference currencies by id, so each one is
 * repointed at the surviving global row before the duplicates are removed.
 */
return new class extends Migration
{
    /** Tables holding a `currency_id` that must follow the merge. */
    private const REFERENCING_TABLES = ['transactions', 'expenses', 'invoices'];

    public function up(): void
    {
        foreach (array_keys(Currency::SYSTEM) as $name) {
            $rows = DB::table('currencies')
                ->whereRaw('UPPER(TRIM(name)) = ?', [strtoupper($name)])
                ->orderByRaw('client_id IS NULL DESC')  // prefer an existing global row
                ->orderBy('id')
                ->get();

            if ($rows->isEmpty()) {
                continue;
            }

            // Keep the first row and promote it to global; fold the rest into it.
            $keeper = $rows->first();

            DB::table('currencies')->where('id', $keeper->id)->update([
                'client_id' => null,
                'deleted_at' => null,
                'updated_at' => now(),
            ]);

            $duplicateIds = $rows->skip(1)->pluck('id')->all();

            if ($duplicateIds === []) {
                continue;
            }

            foreach (self::REFERENCING_TABLES as $table) {
                DB::table($table)
                    ->whereIn('currency_id', $duplicateIds)
                    ->update(['currency_id' => $keeper->id]);
            }

            // Hard delete: these are redundant copies, not user data.
            DB::table('currencies')->whereIn('id', $duplicateIds)->delete();
        }
    }

    public function down(): void
    {
        // Recreate a per-client copy of each system currency and repoint that
        // client's records back at it, restoring the original duplication.
        foreach (array_keys(Currency::SYSTEM) as $name) {
            $global = DB::table('currencies')
                ->whereNull('client_id')
                ->whereRaw('UPPER(TRIM(name)) = ?', [strtoupper($name)])
                ->first();

            if (! $global) {
                continue;
            }

            $clientIds = DB::table('clients')->pluck('id');

            foreach ($clientIds as $index => $clientId) {
                // Reuse the global row for the first client so nothing is orphaned.
                if ($index === 0) {
                    DB::table('currencies')->where('id', $global->id)->update([
                        'client_id' => $clientId,
                        'updated_at' => now(),
                    ]);

                    continue;
                }

                $newId = DB::table('currencies')->insertGetId([
                    'client_id' => $clientId,
                    'name' => $global->name,
                    'rate' => $global->rate,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                foreach (self::REFERENCING_TABLES as $table) {
                    DB::table($table)
                        ->where('currency_id', $global->id)
                        ->where('client_id', $clientId)
                        ->update(['currency_id' => $newId]);
                }
            }
        }
    }
};
