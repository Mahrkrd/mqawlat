<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        $clientId = Auth::user()->client_id;
        $users = User::where('client_id', $clientId)->latest()->paginate(15);

        return Inertia::render('users/index', ['users' => $users]);
    }

    public function create()
    {
        return Inertia::render('users/create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:120',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
            'permission' => 'required|in:admin,user',
            'avatar' => 'nullable|image|max:2048',
        ]);

        $data['client_id'] = Auth::user()->client_id;

        if ($request->hasFile('avatar')) {
            $data['avatar'] = $request->file('avatar')->store('avatars', 'public');
        }

        $user = User::create($data);
        $user->assignRole($data['permission']);

        return redirect()->route('users.index')->with('success', 'flash.userCreated');
    }

    public function edit(User $user)
    {
        abort_unless($user->client_id === Auth::user()->client_id, 403);
        return Inertia::render('users/edit', ['user' => $user]);
    }

    public function update(Request $request, User $user)
    {
        abort_unless($user->client_id === Auth::user()->client_id, 403);

        $data = $request->validate([
            'name' => 'required|string|max:120',
            'email' => 'required|email|unique:users,email,' . $user->id,
            'password' => 'nullable|string|min:8',
            'permission' => 'required|in:admin,user',
            'avatar' => 'nullable|image|max:2048',
        ]);

        if (empty($data['password'])) {
            unset($data['password']);
        }

        if ($request->hasFile('avatar')) {
            $data['avatar'] = $request->file('avatar')->store('avatars', 'public');
        }

        $user->update($data);
        $user->syncRoles([$data['permission']]);

        return redirect()->route('users.index')->with('success', 'flash.userUpdated');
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
