<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Schedule::command('report:send daily')->dailyAt('08:00');
Schedule::command('report:send weekly')->weeklyOn(4, '08:00');
Schedule::command('report:send monthly')->monthlyOn(1, '08:00');
