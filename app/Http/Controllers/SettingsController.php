<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateSettingsRequest;
use App\Models\Client;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class SettingsController extends Controller
{
    public function edit()
    {
        $user = Auth::guard('web')->user();
        $client = Client::find($user->client_id);

        // Admin/user staff may edit settings; Super Admin views them read-only.
        return Inertia::render('settings/index', [
            'client' => $client,
            'canEdit' => $user->isAdmin(),
        ]);
    }

    public function update(UpdateSettingsRequest $request)
    {
        // The route is restricted to admin|user, so a read-only Super Admin never
        // reaches this action. Operational staff may edit all client settings.
        $user = Auth::guard('web')->user();
        $client = Client::find($user->client_id);
        $data = $request->validated();

        foreach (['system_icon', 'report_header_bg', 'report_stamp', 'favicon'] as $fileField) {
            if ($request->hasFile($fileField)) {
                $data[$fileField] = $request->file($fileField)
                    ->store("clients/{$client->id}", 'public');
            }
        }

        $client->update($data);

        return redirect()->route('settings.edit')->with('success', 'flash.settingsUpdated');
    }
}
