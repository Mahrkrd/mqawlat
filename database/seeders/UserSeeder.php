<?php

namespace Database\Seeders;

use App\Models\Client;
use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $client = Client::first();

        $user = User::create([
            'name' => 'Super Admin',
            'email' => 'superadmin@4mbsoft.com',
            'password' => 'password',
            'permission' => 'admin',
            'client_id' => $client->id,
        ]);

        $user->assignRole('admin');
    }
}
