<?php

namespace App\Support;

use App\Models\Client;

/**
 * Provisions a brand-new, fully isolated workspace (tenant) for a user.
 *
 * Every business record in the app is scoped by `client_id`, so giving each user
 * their own Client is what isolates their data, pages, exports and settings from
 * everyone else's. This seeds the baseline reference data a fresh workspace needs
 * to be usable: currencies and transaction types.
 */
class ClientProvisioner
{
    public static function provision(string $name): Client
    {
        $client = Client::create([
            'name' => $name,
            'system_name' => $name,
        ]);

        $client->currencies()->createMany([
            ['name' => 'IQD', 'rate' => 1],
            ['name' => 'USD', 'rate' => 1540],
        ]);

        $client->transactionTypes()->createMany([
            ['name' => 'Deposit', 'operation' => '+'],
            ['name' => 'Withdrawal', 'operation' => '-'],
        ]);

        return $client;
    }
}
