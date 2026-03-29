<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('clients', function (Blueprint $table) {
            $table->id();
            $table->string('name', 120);
            $table->string('phone', 60)->nullable();
            $table->string('email', 60)->nullable();
            $table->string('address', 220)->nullable();
            $table->string('login_email', 60)->nullable()->unique();
            $table->string('login_password')->nullable();
            $table->string('report_header_bg', 220)->nullable();
            $table->string('report_stamp', 220)->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('clients');
    }
};
