<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('mnb:expire-downpayments', function () {
    require_once app_path('Support/api_helpers.php');
    \App\Models\ResortData::connection();
    expireDownpaymentBookings((new DateTimeImmutable('now', new DateTimeZone('Asia/Manila')))->format('Y-m-d H:i:s'));
    $this->info('Expired downpayment bookings were processed.');
})->purpose('Cancel bookings whose downpayment deadline has passed');

Schedule::command('mnb:expire-downpayments')->everyMinute()->withoutOverlapping();
