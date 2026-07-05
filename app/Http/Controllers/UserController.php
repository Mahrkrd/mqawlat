<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Support\ClientProvisioner;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        // The Super Admin manages every staff account across all workspaces.
        // Super Admin accounts themselves are system logins, not manageable
        // records, so they never appear in this list.
        $users = User::whereDoesntHave('roles', fn ($q) => $q->where('name', 'super_admin'))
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
            // Login emails are globally unique — no user may reuse another
            // user's email or an existing customer login email.
            'email' => ['required', 'email', Rule::unique('users', 'email'), Rule::unique('customers', 'login_email')],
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

    public function edit(User $user)
    {
        $this->abortIfSuperAdmin($user);

        return Inertia::render('users/edit', ['user' => $user]);
    }

    public function update(Request $request, User $user)
    {
        $this->abortIfSuperAdmin($user);

        $data = $request->validate([
            'name' => 'required|string|max:120',
            'email' => ['required', 'email', Rule::unique('users', 'email')->ignore($user->id), Rule::unique('customers', 'login_email')],
            'password' => 'nullable|string|min:8|confirmed',
            'avatar' => 'nullable|image|max:2048',
        ]);

        if (empty($data['password'])) {
            unset($data['password']);
        }

        if ($request->hasFile('avatar')) {
            $data['avatar'] = $request->file('avatar')->store('avatars', 'public');
        }

        $user->update($data);

        return redirect()->route('users.index')->with('success', 'flash.userUpdated');
    }

    public function destroy(User $user)
    {
        $this->abortIfSuperAdmin($user);

        $user->delete();

        return redirect()->route('users.index')->with('success', 'flash.userDeleted');
    }

    /**
     * The Super Admin may manage any staff account, but never another Super
     * Admin account (including itself) through this page.
     */
    private function abortIfSuperAdmin(User $user): void
    {
        abort_if($user->hasRole('super_admin'), 403);
    }
}
