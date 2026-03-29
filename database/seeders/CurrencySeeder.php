<?php

namespace Database\Seeders;

use App\Models\Currency;
use Illuminate\Database\Seeder;

class CurrencySeeder extends Seeder
{
    public function run(): void
    {
        Currency::create(['name' => 'IQD', 'rate' => 1]);
        Currency::create(['name' => 'USD', 'rate' => 1540]);
    }
}
