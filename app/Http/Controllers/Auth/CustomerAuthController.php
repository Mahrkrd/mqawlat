<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CustomerAuthController extends Controller
{
    public function create()
    {
        return Inertia::render('customer-portal/login');
    }

    public function store(Request $request)
    {
        $credentials = $request->validate([
            'login_email' => 'required|email',
            'password' => 'required',
        ]);

        if (Auth::guard('customer')->attempt([
            'login_email' => $credentials['login_email'],
            'password' => $credentials['password'],
        ])) {
            $request->session()->regenerate();
            return redirect()->route('portal.dashboard');
        }

        return back()->withErrors([
            'login_email' => __('auth.failed'),
        ]);
    }

    public function destroy(Request $request)
    {
        Auth::guard('customer')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('portal.login');
    }
}
