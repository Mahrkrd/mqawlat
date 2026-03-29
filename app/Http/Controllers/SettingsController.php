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
        $client = Client::find(Auth::guard('web')->user()->client_id);
        return Inertia::render('settings/index', ['client' => $client]);
    }

    public function update(UpdateSettingsRequest $request)
    {
        $client = Client::find(Auth::guard('web')->user()->client_id);
        $data = $request->validated();

        foreach (['system_icon', 'report_header_bg', 'report_stamp'] as $fileField) {
            if ($request->hasFile($fileField)) {
                $data[$fileField] = $request->file($fileField)
                    ->store("clients/{$client->id}", 'public');
            }
        }

        $client->update($data);

        return redirect()->route('settings.edit')->with('success', 'تم تحديث الإعدادات بنجاح');
    }
}
