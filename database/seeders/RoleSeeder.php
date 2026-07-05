<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        // super_admin: read-only across the app + manages staff/admin accounts.
        // admin / user: operational staff with write access.
        foreach (['super_admin', 'admin', 'user'] as $role) {
            Role::firstOrCreate(['name' => $role]);
        }
    }
}
