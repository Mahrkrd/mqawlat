<?php

namespace App\Actions\Fortify;

use App\Models\Customer;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
use Laravel\Fortify\Fortify;

/**
 * Unifies the single `/login` form across the two isolated auth guards.
 *
 * Staff (Super Admin / Admin) live in `users` (the `web` guard, handled by the
 * rest of Fortify's pipeline). Portal customers live in `customers` (the
 * `customer` guard). This pipe runs first: if the submitted email belongs to a
 * customer it authenticates them on the `customer` guard and short-circuits the
 * pipeline with a redirect to the portal; otherwise it hands off to the normal
 * staff authentication pipes via `$next`.
 */
class AttemptCustomerAuthentication
{
    public function handle(Request $request, Closure $next)
    {
        $email = $request->input(Fortify::username());

        // Not a customer login → let Fortify's staff pipeline handle it.
        if (! Customer::where('login_email', $email)->exists()) {
            return $next($request);
        }

        $authenticated = Auth::guard('customer')->attempt(
            ['login_email' => $email, 'password' => $request->input('password')],
            $request->boolean('remember'),
        );

        if ($authenticated) {
            $request->session()->regenerate();

            return redirect()->route('portal.dashboard');
        }

        // Known customer email but wrong password: fail exactly like a staff
        // login would, rather than falling through to the `users` table.
        throw ValidationException::withMessages([
            Fortify::username() => [trans('auth.failed')],
        ]);
    }
}
