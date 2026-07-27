<?php

namespace App\Support;

use App\Models\Client;

/**
 * Provisions a brand-new, fully isolated workspace (tenant) for a user.
 *
 * Every business record in the app is scoped by `client_id`, so giving each user
 * their own Client is what isolates their data, pages, exports and settings from
 * everyone else's.
 *
 * There is no reference data left to seed per workspace: the system currencies
 * are global rows shared by every client (see Currency::SYSTEM) and transaction
 * types are hard-coded in App\Enums\TransactionType. A new workspace picks both
 * up automatically, so nothing is duplicated per signup.
 */
class ClientProvisioner
{
    public static function provision(string $name): Client
    {
        return Client::create([
            'name' => $name,
            'system_name' => $name,
        ]);
    }
}
