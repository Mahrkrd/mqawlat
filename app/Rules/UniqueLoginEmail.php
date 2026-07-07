<?php

namespace App\Rules;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Support\Facades\DB;

/**
 * Enforces that a login email is globally unique across every real login in the
 * system: staff (`users.email`, which includes the Super Admin and every Admin)
 * and portal customers (`customers.login_email`). No two accounts may share an
 * email regardless of role.
 *
 * The `clients` table also has a `login_email` column, but a client is a
 * workspace record, not an authenticatable login (no auth guard is wired to it
 * and ClientProvisioner never sets it), so it is intentionally NOT checked here.
 *
 * Pass the id of the record being updated so it does not collide with itself:
 *   new UniqueLoginEmail(ignoreUserId: $user->id)       // editing a staff user
 *   new UniqueLoginEmail(ignoreCustomerId: $customer->id) // editing a customer
 *   new UniqueLoginEmail()                                // creating either
 */
class UniqueLoginEmail implements ValidationRule
{
    public function __construct(
        protected ?int $ignoreUserId = null,
        protected ?int $ignoreCustomerId = null,
    ) {}

    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if ($value === null || $value === '') {
            return;
        }

        $usedByUser = DB::table('users')
            ->where('email', $value)
            ->when($this->ignoreUserId, fn ($q, $id) => $q->where('id', '!=', $id))
            ->exists();

        // Include soft-deleted customers: the unique index on
        // customers.login_email still reserves the value for trashed rows, so a
        // friendly error here beats a raw database exception on save.
        $usedByCustomer = DB::table('customers')
            ->where('login_email', $value)
            ->when($this->ignoreCustomerId, fn ($q, $id) => $q->where('id', '!=', $id))
            ->exists();

        if ($usedByUser || $usedByCustomer) {
            $fail('This email is already used by another account.');
        }
    }
}
