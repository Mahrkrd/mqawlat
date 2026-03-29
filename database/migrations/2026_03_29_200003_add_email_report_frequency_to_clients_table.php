<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
  public function up(): void
  {
    Schema::table('clients', function (Blueprint $table) {
      $table->string('email_report_frequency', 10)->default('weekly')->after('email_report_address');
    });
  }

  public function down(): void
  {
    Schema::table('clients', function (Blueprint $table) {
      $table->dropColumn('email_report_frequency');
    });
  }
};
