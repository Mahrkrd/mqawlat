<?php

namespace Database\Seeders;

use App\Models\User;
use App\Support\ClientProvisioner;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Super Admin — owns no workspace (client_id null). Read-only across the
        // app; its only job is creating/deleting user accounts.
        $superAdmin = User::create([
            'name' => 'Super Admin',
            'email' => 'superadmin@4mbsoft.com',
            'password' => 'SuperAdmin#2026',
            'permission' => 'super_admin',
            'client_id' => null,
            'email_verified_at' => now(),
        ]);
        $superAdmin->assignRole('super_admin');

        // Sample Admin — full operational access inside its own isolated
        // workspace (own currencies, transaction types, expense categories).
        $client = ClientProvisioner::provision('Admin');
        $admin = User::create([
            'name' => 'Admin',
            'email' => 'admin@4mbsoft.com',
            'password' => 'Admin#2026',
            'permission' => 'admin',
            'client_id' => $client->id,
            'email_verified_at' => now(),
        ]);
        $admin->assignRole('admin');
    }
}
