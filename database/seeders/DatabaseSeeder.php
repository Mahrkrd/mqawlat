<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            ClientSeeder::class,
            CurrencySeeder::class,
            TransactionTypeSeeder::class,
            RoleSeeder::class,
            UserSeeder::class,
            ExpenseCategorySeeder::class,
        ]);
    }
}
