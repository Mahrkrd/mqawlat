<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Clean, self-contained seed. Each user owns an isolated workspace, but
        // the system currencies are GLOBAL rows shared by every client (seeded
        // once here, not per-client) and transaction types are hard-coded in
        // App\Enums\TransactionType. (OldDatabaseSeeder is intentionally excluded —
        // it imports from an external legacy `dilwar` MySQL database and is not
        // part of a fresh install.)
        $this->call([
            RoleSeeder::class,
            CurrencySeeder::class,
            UserSeeder::class,
            CustomerSeeder::class,
        ]);
    }
}
