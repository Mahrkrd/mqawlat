<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('customers', function (Blueprint $table) {
            $table->id();
            $table->string('name', 120);
            $table->string('phone', 60)->nullable();
            $table->string('address', 60)->nullable();
            $table->string('rep', 120)->nullable();
            $table->foreignId('client_id')->constrained('clients');
            $table->decimal('balance', 15, 2)->default(0);
            $table->string('login_email', 60)->nullable()->unique();
            $table->string('login_password')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('customers');
    }
};
