<?php

namespace Database\Seeders;

use App\Models\User;
use App\Support\ClientProvisioner;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Super Admin — a read-only observer across ALL workspaces (that behaviour
        // is driven by the super_admin role, not by client_id). It still owns its
        // own workspace so it can manage its own branding on the settings page.
        $superClient = ClientProvisioner::provision('Super Admin');
        $superAdmin = User::create([
            'name' => 'Super Admin',
            'email' => 'superadmin@4mbsoft.com',
            'password' => 'SuperAdmin#2026',
            'permission' => 'super_admin',
            'client_id' => $superClient->id,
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
