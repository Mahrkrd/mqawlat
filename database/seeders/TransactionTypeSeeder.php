<?php

namespace Database\Seeders;

use App\Models\TransactionType;
use Illuminate\Database\Seeder;

class TransactionTypeSeeder extends Seeder
{
    public function run(): void
    {
        TransactionType::create(['name' => 'Deposit', 'operation' => '+']);
        TransactionType::create(['name' => 'Withdrawal', 'operation' => '-']);
    }
}
