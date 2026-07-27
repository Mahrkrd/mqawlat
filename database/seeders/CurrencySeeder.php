<?php

namespace Database\Seeders;

use App\Models\Currency;
use Illuminate\Database\Seeder;

/**
 * Seeds the global system currencies shared by every workspace.
 *
 * These are NOT per-client: one row each, with `client_id` left null, so a new
 * signup picks them up without adding duplicates. See Currency::SYSTEM.
 */
class CurrencySeeder extends Seeder
{
    public function run(): void
    {
        foreach (Currency::SYSTEM as $name => $rate) {
            Currency::firstOrCreate(
                ['name' => $name, 'client_id' => null],
                ['rate' => $rate],
            );
        }
    }
}
