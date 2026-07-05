<?php

namespace App\Http\Controllers;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Auth;

abstract class Controller
{
    /**
     * The client_id the current user may view, or null for the Super Admin who
     * sees every workspace's data (global read-only observer).
     */
    protected function viewableClientId(): ?int
    {
        $user = Auth::user();

        return $user->isSuperAdmin() ? null : $user->client_id;
    }

    /**
     * Scope a query to the current user's workspace — except for the Super Admin,
     * who sees all workspaces combined.
     */
    protected function scopeViewable(Builder $query): Builder
    {
        $clientId = $this->viewableClientId();

        return $clientId === null ? $query : $query->where('client_id', $clientId);
    }

    /**
     * Guard read access to a single record. The Super Admin may view any record;
     * everyone else is restricted to their own workspace.
     */
    protected function authorizeView(object $model): void
    {
        if (Auth::user()->isSuperAdmin()) {
            return;
        }

        abort_unless($model->client_id === Auth::user()->client_id, 403);
    }
}
