<?php

namespace Database\Seeders;

use App\Models\User;
use App\Support\ClientProvisioner;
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

        // Preserve any existing Super Admin's workspace so re-running this seeder
        // never orphans it or provisions a duplicate. (The user row is replaced
        // below to reset identity/credentials, but the workspace is reused.)
        $existingClientId = User::role('super_admin')->value('client_id');

        // Remove the old edit-capable Super Admin login(s).
        User::role('super_admin')->get()->each->delete();

        $superAdmin = User::firstOrCreate(
            ['email' => 'superadmin@4mbsoft.com'],
            [
                'name' => 'Super Admin',
                'password' => 'SuperAdmin#2026',
                'permission' => 'super_admin',
                'email_verified_at' => now(),
            ],
        );

        $superAdmin->syncRoles(['super_admin']);

        // The Super Admin owns its own workspace so it can manage its own branding
        // on the settings page (its all-workspaces read access comes from the role,
        // not from client_id). Reuse the prior workspace if there was one; otherwise
        // provision a fresh one. This keeps re-runs idempotent — no duplicate clients.
        $clientId = $existingClientId ?? ClientProvisioner::provision('Super Admin')->id;
        $superAdmin->update(['client_id' => $clientId]);
    }
}
