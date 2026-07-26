<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateSettingsRequest;
use App\Models\Client;
use App\Models\Currency;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class SettingsController extends Controller
{
    public function edit()
    {
        $user = Auth::guard('web')->user();
        $client = Client::find($user->client_id);

        // Admin/user staff and the Super Admin may all edit their own workspace
        // branding here. (This is a settings-page UI flag only — it does not grant
        // the Super Admin write access to business data, which stays role-gated.)
        return Inertia::render('settings/index', [
            'client' => $client,
            'canEdit' => $user->isAdmin() || $user->isSuperAdmin(),
            // Currencies are per-workspace reference data managed from this page.
            'currencies' => Currency::where('client_id', $user->client_id)
                ->orderBy('name')
                ->get(),
        ]);
    }

    public function update(UpdateSettingsRequest $request)
    {
        // Admin/user staff and the Super Admin may each edit their own workspace
        // branding. Every such account owns a Client row; guard defensively in case
        // one is missing (e.g. a Super Admin not yet re-seeded with a workspace).
        $user = Auth::guard('web')->user();
        $client = Client::find($user->client_id);

        abort_unless($client, 403);

        $data = $request->validated();

        foreach (['system_icon', 'favicon'] as $fileField) {
            if ($request->hasFile($fileField)) {
                $data[$fileField] = $request->file($fileField)
                    ->store("clients/{$client->id}", 'public');
            }
        }

        $client->update($data);

        return redirect()->route('settings.edit')->with('success', 'flash.settingsUpdated');
    }
}
