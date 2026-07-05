<?php

namespace Database\Seeders;

use App\Models\Client;
use App\Models\Customer;
use Illuminate\Database\Seeder;

class CustomerSeeder extends Seeder
{
    public function run(): void
    {
        $client = Client::first();

        // Sample Customer with portal login credentials (customer guard).
        // `login_password` is auto-hashed by the Customer model cast.
        Customer::create([
            'name' => 'Sample Customer',
            'phone' => '07500000000',
            'address' => 'Duhok',
            'client_id' => $client->id,
            'login_email' => 'customer@4mbsoft.com',
            'login_password' => 'Customer#2026',
        ]);
    }
}
