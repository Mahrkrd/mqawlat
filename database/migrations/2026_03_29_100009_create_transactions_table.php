<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->string('ref', 60)->unique();
            $table->foreignId('client_id')->constrained('clients');
            $table->foreignId('customer_id')->nullable()->constrained('customers');
            $table->foreignId('invoice_id')->nullable()->constrained('invoices');
            $table->date('transaction_date')->nullable();
            $table->foreignId('transaction_type_id')->constrained('transaction_types');
            $table->foreignId('currency_id')->constrained('currencies');
            $table->decimal('amount', 15, 2);
            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
