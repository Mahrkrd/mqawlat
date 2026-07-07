<?php

use App\Models\Client;
use App\Models\Currency;
use App\Models\Customer;
use App\Models\Invoice;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

/**
 * A customer's debt must count only UNPAID invoices. A "paid" invoice is settled
 * and must never inflate the debt (the bug this fixes).
 */

beforeEach(function () {
    foreach (['super_admin', 'admin', 'user'] as $role) {
        Role::findOrCreate($role, 'web');
    }
    app(PermissionRegistrar::class)->forgetCachedPermissions();
});

function debtSetup(): array
{
    $client = Client::create(['name' => 'WS', 'system_name' => 'WS']);
    $user = User::factory()->create(['client_id' => $client->id]);
    $user->assignRole('admin');
    test()->actingAs($user);

    $currency = Currency::create(['client_id' => $client->id, 'name' => 'USD', 'rate' => 1]);
    $customer = Customer::create([
        'name' => 'Debtor',
        'client_id' => $client->id,
        'login_email' => 'debtor@example.com',
        'login_password' => 'secret123',
    ]);

    return [$client, $currency, $customer];
}

function makeInvoice(array $ctx, string $status, float $amount, string $ref): void
{
    [$client, $currency, $customer] = $ctx;
    Invoice::create([
        'client_id' => $client->id,
        'customer_id' => $customer->id,
        'ref' => $ref,
        'date' => now()->toDateString(),
        'currency_id' => $currency->id,
        'payment_status' => $status,
        'fee_customs' => $amount, // total_price is derived from the fee fields
    ]);
}

test('a paid invoice does not count toward customer debt', function () {
    $ctx = debtSetup();
    $customer = $ctx[2];

    makeInvoice($ctx, 'unpaid', 100, 'INV-1');
    makeInvoice($ctx, 'paid', 500, 'INV-2');

    $this->get("/customers/{$customer->id}")
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            // Only the unpaid 100 is owed; the paid 500 is excluded.
            ->where('balances.USD.invoices', fn ($v) => (float) $v === 100.0)
            ->where('balances.USD.balance', fn ($v) => (float) $v === -100.0)
        );
});

test('an invoice fully paid leaves zero debt', function () {
    $ctx = debtSetup();
    $customer = $ctx[2];

    makeInvoice($ctx, 'paid', 6367, 'INV-1');

    $this->get("/customers/{$customer->id}")
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('balances.USD.invoices', fn ($v) => (float) $v === 0.0)
            ->where('balances.USD.balance', fn ($v) => (float) $v === 0.0)
        );
});
