<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('invoices', function (Blueprint $table) {
            $table->id();
            $table->foreignId('client_id')->constrained('clients');
            $table->foreignId('customer_id')->nullable()->constrained('customers');
            $table->string('ref', 120)->unique();
            $table->date('date')->nullable();
            $table->string('company_rep', 120)->nullable();
            $table->string('driver_name', 120)->nullable();
            $table->string('car_plate', 60)->nullable();
            $table->string('manifest_number', 60)->nullable();
            $table->string('product_type', 120)->nullable();
            $table->decimal('fee_customs', 15, 2)->default(0);
            $table->decimal('fee_export_price', 15, 2)->default(0);
            $table->decimal('fee_declaration', 15, 2)->default(0);
            $table->decimal('fee_worker', 15, 2)->default(0);
            $table->decimal('fee_sgs', 15, 2)->default(0);
            $table->decimal('fee_discovery', 15, 2)->default(0);
            $table->decimal('fee_name_change', 15, 2)->default(0);
            $table->decimal('fee_discovery_tasreha', 15, 2)->default(0);
            $table->decimal('fee_other', 15, 2)->default(0);
            $table->decimal('fee_customs_penalty', 15, 2)->default(0);
            $table->decimal('fee_dp', 15, 2)->default(0);
            $table->decimal('total_price', 15, 2)->default(0);
            $table->foreignId('currency_id')->nullable()->constrained('currencies');
            $table->enum('payment_status', ['paid', 'unpaid'])->default('unpaid');
            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('invoices');
    }
};
