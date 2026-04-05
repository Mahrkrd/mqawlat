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

        return Inertia::render('settings/index', [
            'client' => $client,
            'isSuperAdmin' => (int) $user->id === 1,
        ]);
    }

    public function update(UpdateSettingsRequest $request)
    {
        $user = Auth::guard('web')->user();
        $client = Client::find($user->client_id);
        $data = $request->validated();

        // Only super admin (user ID 1) can update these fields
        if ($user->id !== 1) {
            unset(
                $data['system_name'],
                $data['system_icon'],
                $data['favicon'],
                $data['email_report_enabled'],
                $data['email_report_address'],
                $data['email_report_frequency'],
            );
        }

        foreach (['system_icon', 'report_header_bg', 'report_stamp', 'favicon'] as $fileField) {
            if ($request->hasFile($fileField)) {
                $data[$fileField] = $request->file($fileField)
                    ->store("clients/{$client->id}", 'public');
            }
        }

        $client->update($data);

        return redirect()->route('settings.edit')->with('success', 'تم تحديث الإعدادات بنجاح');
    }
}
