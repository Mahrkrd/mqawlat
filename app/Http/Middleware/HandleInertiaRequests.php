<?php

namespace App\Http\Middleware;

use App\Models\Currency;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $user = Auth::guard('web')->user();
        $customer = Auth::guard('customer')->user();

        $locale = $request->cookie('app_language');

        if (! in_array($locale, HandleLanguage::SUPPORTED, true)) {
            $locale = HandleLanguage::DEFAULT;
        }

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'locale' => $locale,
            'auth' => [
                'user' => $user ? [
                    ...$user->toArray(),
                    'client' => $user->client,
                    'roles' => $user->getRoleNames(),
                    // Convenience flags for role-based UI gating.
                    'is_super_admin' => $user->isSuperAdmin(),
                    // Super Admin is read-only; only Admin/user staff may write.
                    'can_write' => $user->isAdmin(),
                ] : null,
                'customer' => $customer?->load('client'),
            ],
            'clientSettings' => ($user?->client ?? $customer?->client) ? [
                'system_name' => ($user?->client ?? $customer?->client)?->system_name,
                'system_icon' => ($user?->client ?? $customer?->client)?->system_icon,
                'favicon' => ($user?->client ?? $customer?->client)?->favicon,
            ] : null,
            // Currencies are per-workspace (client). Share only the current
            // account's currencies so a user never sees another user's list.
            'currencies' => fn () => $user
                ? Currency::where('client_id', $user->client_id)->get()
                : ($customer ? Currency::where('client_id', $customer->client_id)->get() : collect()),
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
        ];
    }
}
