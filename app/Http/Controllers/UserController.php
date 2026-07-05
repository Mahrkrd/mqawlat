<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Support\ClientProvisioner;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        $clientId = Auth::user()->client_id;

        // The Super Admin account itself is a system login, not a manageable
        // staff record, so it never appears in this list. No pagination — the
        // full staff list is shown.
        $users = User::where('client_id', $clientId)
            ->whereDoesntHave('roles', fn ($q) => $q->where('name', 'super_admin'))
            ->latest()
            ->get();

        return Inertia::render('users/index', ['users' => $users]);
    }

    public function create()
    {
        return Inertia::render('users/create');
    }

    public function store(Request $request)
    {
        // `permission` is limited to admin|user so a Super Admin cannot mint another
        // super_admin through this form (no privilege escalation). The route itself is
        // already restricted to super_admin.
        $data = $request->validate([
            'name' => 'required|string|max:120',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
            'permission' => 'required|in:admin,user',
            'avatar' => 'nullable|image|max:2048',
        ]);

        // Each user gets their own isolated workspace (its own client + baseline
        // reference data), so their data never mixes with another user's.
        $data['client_id'] = ClientProvisioner::provision($data['name'])->id;

        if ($request->hasFile('avatar')) {
            $data['avatar'] = $request->file('avatar')->store('avatars', 'public');
        }

        $user = User::create($data);
        $user->assignRole($data['permission']);

        return redirect()->route('users.index')->with('success', 'flash.userCreated');
    }

    public function destroy(User $user)
    {
        abort_unless($user->client_id === Auth::user()->client_id, 403);

        if ($user->id === Auth::id()) {
            return redirect()->route('users.index')->with('error', 'flash.cannotDeleteSelf');
        }

        $user->delete();

        return redirect()->route('users.index')->with('success', 'flash.userDeleted');
    }
}
