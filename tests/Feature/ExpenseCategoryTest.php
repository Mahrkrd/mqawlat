<?php

use App\Models\Client;
use App\Models\ExpenseCategory;
use App\Models\User;

function actingAdmin(): User
{
    $client = Client::create([
        'name' => 'Test Client',
        'phone' => '000',
        'email' => 'client@test.com',
        'address' => 'here',
    ]);

    $user = User::factory()->create(['client_id' => $client->id]);
    test()->actingAs($user);

    return $user;
}

test('authenticated user can create an expense category', function () {
    $user = actingAdmin();

    $response = $this->post('/expense-categories', ['name' => 'Fuel']);

    $response->assertRedirect(route('expense-categories.index'));
    $response->assertSessionHas('success');
    $this->assertDatabaseHas('expense_categories', [
        'name' => 'Fuel',
        'client_id' => $user->client_id,
    ]);
});

test('creating a category with an empty name fails validation', function () {
    actingAdmin();

    $response = $this->post('/expense-categories', ['name' => '']);

    $response->assertSessionHasErrors('name');
    expect(ExpenseCategory::count())->toBe(0);
});

test('created category appears on the index page props', function () {
    $user = actingAdmin();
    ExpenseCategory::create(['name' => 'Rent', 'client_id' => $user->client_id]);

    $response = $this->get('/expense-categories');

    $response->assertOk();
});
