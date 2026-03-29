<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
  public function up(): void
  {
    Schema::table('expenses', function (Blueprint $table) {
      $table->string('photo', 300)->nullable()->after('note');
    });
  }

  public function down(): void
  {
    Schema::table('expenses', function (Blueprint $table) {
      $table->dropColumn('photo');
    });
  }
};
