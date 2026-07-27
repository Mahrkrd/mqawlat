<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Currency extends Model
{
    use HasFactory, SoftDeletes;

    /**
     * The currencies the system always provides, with the rate each is seeded at.
     *
     * These exist as a single GLOBAL row each (`client_id` = null) shared by every
     * workspace, rather than one copy per client — that duplication grew by two
     * rows with every new user and served no purpose. They cannot be renamed or
     * deleted; only the rate may be updated (exchange rates move over time), and
     * that rate is shared by all workspaces.
     */
    public const SYSTEM = [
        'IQD' => 1,
        'USD' => 1540,
    ];

    protected $fillable = ['name', 'rate', 'client_id'];

    protected $appends = ['is_system'];

    protected function casts(): array
    {
        return [
            'rate' => 'decimal:2',
        ];
    }

    /**
     * Limit a query to the currencies $clientId may use: its own custom ones plus
     * the global system rows. A null $clientId (Super Admin) sees everything.
     */
    public function scopeForClient(Builder $query, ?int $clientId): Builder
    {
        if ($clientId === null) {
            return $query;
        }

        return $query->where(fn (Builder $q) => $q
            ->where('client_id', $clientId)
            ->orWhereNull('client_id'));
    }

    /**
     * Whether this row is a global system currency. Exposed to the frontend so
     * the settings table can hide the delete action and lock the name field.
     */
    public function getIsSystemAttribute(): bool
    {
        return $this->client_id === null;
    }

    public static function isSystemName(?string $name): bool
    {
        return array_key_exists(strtoupper(trim((string) $name)), static::SYSTEM);
    }

    /** Whether $name is this currency's own name, ignoring case and padding. */
    public function isSameSystemName(?string $name): bool
    {
        return strtoupper(trim((string) $name)) === strtoupper(trim((string) $this->name));
    }

    public function client(): BelongsTo
    {
        return $this->belongsTo(Client::class);
    }
}
