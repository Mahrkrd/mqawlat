<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('expenses', function (Blueprint $table) {
            $table->id();
            $table->string('title', 200)->nullable();
            $table->foreignId('category_id')->constrained('expense_categories');
            $table->decimal('amount', 15, 2);
            $table->date('date')->nullable();
            $table->text('note')->nullable();
            $table->foreignId('client_id')->constrained('clients');
            $table->foreignId('currency_id')->constrained('currencies');
            $table->foreignId('customer_id')->constrained('customers');
            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('expenses');
    }
};
