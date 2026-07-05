<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

/**
 * Replaces any existing Super Admin login with the new read-only Super Admin,
 * without touching business data. Safe to run against a live database:
 *
 *   php artisan db:seed --class=SuperAdminSeeder
 *
 * The read-only behaviour itself is enforced by role/route gating (see routes/web.php);
 * this seeder only fixes the identity/credentials of the account. The Super Admin can
 * view everything and create Admin/User accounts — nothing else.
 */
class SuperAdminSeeder extends Seeder
{
    public function run(): void
    {
        Role::firstOrCreate(['name' => 'super_admin']);

        // Remove the old edit-capable Super Admin login(s).
        User::role('super_admin')->get()->each->delete();

        // Super Admin owns no workspace (client_id null) — it only manages accounts.
        $superAdmin = User::firstOrCreate(
            ['email' => 'superadmin@4mbsoft.com'],
            [
                'name' => 'Super Admin',
                'password' => 'SuperAdmin#2026',
                'permission' => 'super_admin',
                'client_id' => null,
                'email_verified_at' => now(),
            ],
        );

        $superAdmin->syncRoles(['super_admin']);
    }
}
