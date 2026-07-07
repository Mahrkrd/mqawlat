<?php

use App\Models\Client;
use App\Models\Customer;
use App\Models\User;
use App\Rules\UniqueLoginEmail;
use Illuminate\Support\Facades\Validator;

function validateEmail(string $email, UniqueLoginEmail $rule): bool
{
    return Validator::make(
        ['email' => $email],
        ['email' => [$rule]],
    )->passes();
}

function makeCustomer(string $loginEmail): Customer
{
    $client = Client::create([
        'name' => 'Test Client',
        'phone' => '000',
        'email' => 'client-' . uniqid() . '@test.com',
        'address' => 'here',
    ]);

    return Customer::create([
        'name' => 'Test Customer',
        'client_id' => $client->id,
        'login_email' => $loginEmail,
        'login_password' => 'secret123',
    ]);
}

test('an email already used by a staff user is rejected', function () {
    User::factory()->create(['email' => 'taken@example.com']);

    expect(validateEmail('taken@example.com', new UniqueLoginEmail()))->toBeFalse();
});

test('an email already used by a customer login is rejected', function () {
    makeCustomer('customer@example.com');

    expect(validateEmail('customer@example.com', new UniqueLoginEmail()))->toBeFalse();
});

test('a brand new email is accepted', function () {
    expect(validateEmail('fresh@example.com', new UniqueLoginEmail()))->toBeTrue();
});

test('a user keeping its own email on update is accepted', function () {
    $user = User::factory()->create(['email' => 'me@example.com']);

    expect(validateEmail('me@example.com', new UniqueLoginEmail(ignoreUserId: $user->id)))->toBeTrue();
});

test('a customer keeping its own login email on update is accepted', function () {
    $customer = makeCustomer('mine@example.com');

    expect(validateEmail('mine@example.com', new UniqueLoginEmail(ignoreCustomerId: $customer->id)))->toBeTrue();
});

test('updating a user cannot steal a customer login email (the leak that was fixed)', function () {
    $user = User::factory()->create(['email' => 'staff@example.com']);
    makeCustomer('client-login@example.com');

    // Even while ignoring the user's own row, a customer's email is still off limits.
    expect(validateEmail('client-login@example.com', new UniqueLoginEmail(ignoreUserId: $user->id)))->toBeFalse();
});

test('a soft-deleted customer still reserves its login email', function () {
    $customer = makeCustomer('gone@example.com');
    $customer->delete();

    expect(validateEmail('gone@example.com', new UniqueLoginEmail()))->toBeFalse();
});
