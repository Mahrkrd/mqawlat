<?php

namespace App\Support;

use App\Models\Client;

/**
 * Provisions a brand-new, fully isolated workspace (tenant) for a user.
 *
 * Every business record in the app is scoped by `client_id`, so giving each user
 * their own Client is what isolates their data, pages, exports and settings from
 * everyone else's. This seeds the baseline reference data a fresh workspace needs
 * to be usable: currencies, transaction types and default expense categories.
 */
class ClientProvisioner
{
    /** Default expense categories seeded into every new workspace. */
    private const EXPENSE_CATEGORIES = [
        'مصاريف مكتبية',
        'مصاريف النقل',
        'رواتب الموظفين',
        'مصاريف الصيانة',
        'مصاريف أخرى',
    ];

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

        $client->expenseCategories()->createMany(
            array_map(fn (string $categoryName) => ['name' => $categoryName], self::EXPENSE_CATEGORIES)
        );

        return $client;
    }
}
