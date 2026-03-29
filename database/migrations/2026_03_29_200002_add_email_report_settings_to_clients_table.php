<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
  public function up(): void
  {
    Schema::table('clients', function (Blueprint $table) {
      $table->boolean('email_report_enabled')->default(false)->after('system_icon');
      $table->string('email_report_address', 120)->nullable()->after('email_report_enabled');
    });
  }

  public function down(): void
  {
    Schema::table('clients', function (Blueprint $table) {
      $table->dropColumn(['email_report_enabled', 'email_report_address']);
    });
  }
};
