<?php

namespace Database\Seeders;

use App\Models\Client;
use Illuminate\Database\Seeder;

class ClientSeeder extends Seeder
{
    public function run(): void
    {
        Client::create([
            'name' => '4MB Soft',
            'login_email' => 'admin@4mbsoft.com',
            'login_password' => 'password123',
        ]);
    }
}
