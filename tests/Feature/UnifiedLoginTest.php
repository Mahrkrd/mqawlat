<?php

use App\Models\Client;
use App\Models\Customer;
use App\Models\User;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

/**
 * Covers the unified `/login` entry point: staff (Super Admin / Admin) authenticate
 * on the `web` guard, portal customers on the isolated `customer` guard — from the
 * one form. Also verifies the two guards stay isolated from each other's routes.
 */

beforeEach(function () {
    foreach (['super_admin', 'admin', 'user'] as $role) {
        Role::findOrCreate($role, 'web');
    }
    app(PermissionRegistrar::class)->forgetCachedPermissions();
});

function makeStaff(string $email, string $role): User
{
    // Admins own a workspace; the Super Admin does not.
    $clientId = $role === 'super_admin'
        ? null
        : Client::create(['name' => 'WS', 'system_name' => 'WS'])->id;

    $user = User::factory()->create(['email' => $email, 'client_id' => $clientId]);
    $user->assignRole($role);

    return $user;
}

function makePortalCustomer(string $email, string $password = 'secret123'): Customer
{
    $client = Client::create(['name' => 'WS', 'system_name' => 'WS']);

    return Customer::create([
        'name' => 'Portal Customer',
        'client_id' => $client->id,
        'login_email' => $email,
        'login_password' => $password, // hashed by the model's `hashed` cast
    ]);
}

test('super admin authenticates on the web guard from the unified login', function () {
    $admin = makeStaff('super@example.com', 'super_admin');

    $response = $this->post(route('login.store'), [
        'email' => 'super@example.com',
        'password' => 'password',
    ]);

    $this->assertAuthenticatedAs($admin, 'web');
    $this->assertGuest('customer');
    $response->assertRedirect();
});

test('admin authenticates on the web guard from the unified login', function () {
    $admin = makeStaff('admin@example.com', 'admin');

    $response = $this->post(route('login.store'), [
        'email' => 'admin@example.com',
        'password' => 'password',
    ]);

    $this->assertAuthenticatedAs($admin, 'web');
    $response->assertRedirect(route('dashboard', absolute: false));
});

test('customer authenticates on the customer guard and lands on the portal', function () {
    $customer = makePortalCustomer('customer@example.com');

    $response = $this->post(route('login.store'), [
        'email' => 'customer@example.com',
        'password' => 'secret123',
    ]);

    $this->assertAuthenticatedAs($customer, 'customer');
    $this->assertGuest('web');
    $response->assertRedirect(route('portal.dashboard'));
});

test('a customer with the wrong password is rejected and not logged in', function () {
    makePortalCustomer('customer@example.com');

    $response = $this->from(route('login'))->post(route('login.store'), [
        'email' => 'customer@example.com',
        'password' => 'wrong-password',
    ]);

    $this->assertGuest('customer');
    $response->assertSessionHasErrors('email');
});

test('an authenticated customer cannot reach the admin app', function () {
    makePortalCustomer('customer@example.com');

    // Log in for real (leaves the default `web` guard untouched, unlike a test
    // actingAs('customer') helper) so the admin routes see a genuine guest.
    $this->post(route('login.store'), [
        'email' => 'customer@example.com',
        'password' => 'secret123',
    ]);
    $this->app['auth']->forgetGuards();

    $this->get('/')->assertRedirect(route('login'));
});

test('an authenticated staff user cannot reach the customer portal', function () {
    $admin = makeStaff('admin@example.com', 'admin');

    $this->actingAs($admin, 'web')
        ->get(route('portal.dashboard'))
        ->assertRedirect(route('login'));
});

test('the old portal login url funnels to the unified login', function () {
    $this->get(route('portal.login'))->assertRedirect('/login');
});

test('creating a customer requires login credentials', function () {
    $admin = makeStaff('admin@example.com', 'admin');

    $response = $this->actingAs($admin, 'web')->post('/customers', [
        'name' => 'No Login Customer',
    ]);

    $response->assertSessionHasErrors(['login_email', 'login_password']);
    expect(Customer::count())->toBe(0);
});

test('a customer login email cannot reuse a staff email', function () {
    $admin = makeStaff('admin@example.com', 'admin');

    $response = $this->actingAs($admin, 'web')->post('/customers', [
        'name' => 'Clash Customer',
        'login_email' => 'admin@example.com', // already a staff login
        'login_password' => 'secret123',
    ]);

    $response->assertSessionHasErrors('login_email');
    expect(Customer::count())->toBe(0);
});

test('a customer created by an admin can immediately log in', function () {
    $admin = makeStaff('admin@example.com', 'admin');

    $this->actingAs($admin, 'web')->post('/customers', [
        'name' => 'Fresh Customer',
        'login_email' => 'fresh@example.com',
        'login_password' => 'secret123',
    ])->assertRedirect(route('customers.index'));

    // The customer belongs to the creating admin's workspace.
    $this->assertDatabaseHas('customers', [
        'login_email' => 'fresh@example.com',
        'client_id' => $admin->client_id,
    ]);

    // Fresh session: the brand-new customer can log in through the unified form.
    $this->app['auth']->forgetGuards();
    $this->flushSession();

    $this->post(route('login.store'), [
        'email' => 'fresh@example.com',
        'password' => 'secret123',
    ])->assertRedirect(route('portal.dashboard'));

    $this->assertAuthenticated('customer');
});
