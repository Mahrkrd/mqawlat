<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('clients', function (Blueprint $table) {
            $table->dropColumn([
                'report_header_bg',
                'report_stamp',
                'email_report_enabled',
                'email_report_address',
                'email_report_frequency',
            ]);
        });
    }

    public function down(): void
    {
        Schema::table('clients', function (Blueprint $table) {
            $table->string('report_header_bg', 220)->nullable();
            $table->string('report_stamp', 220)->nullable();
            $table->boolean('email_report_enabled')->default(false);
            $table->string('email_report_address', 120)->nullable();
            $table->string('email_report_frequency', 10)->default('weekly');
        });
    }
};
