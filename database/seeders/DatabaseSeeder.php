<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Clean, self-contained seed. Each user owns an isolated workspace, so
        // reference data (currencies, transaction types, expense categories) is
        // provisioned per-client by UserSeeder via ClientProvisioner — not seeded
        // globally. (OldDatabaseSeeder is intentionally excluded — it imports from
        // an external legacy `dilwar` MySQL database and is not part of a fresh install.)
        $this->call([
            RoleSeeder::class,
            UserSeeder::class,
            CustomerSeeder::class,
        ]);
    }
}
