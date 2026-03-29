<?php

namespace Database\Seeders;

use App\Models\Client;
use App\Models\ExpenseCategory;
use Illuminate\Database\Seeder;

class ExpenseCategorySeeder extends Seeder
{
    public function run(): void
    {
        $client = Client::first();

        $categories = [
            'مصاريف مكتبية',
            'مصاريف النقل',
            'رواتب الموظفين',
            'مصاريف الصيانة',
            'مصاريف أخرى',
        ];

        foreach ($categories as $name) {
            ExpenseCategory::create([
                'name' => $name,
                'client_id' => $client->id,
            ]);
        }
    }
}
