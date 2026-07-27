<?php

use App\Enums\TransactionType;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Moves transaction types out of the database and into a hard-coded PHP enum.
 *
 * `transaction_types` was per-workspace reference data, which meant every client
 * carried its own duplicate Deposit/Withdrawal pair and the rows were editable
 * even though the app only ever understands the '+'/'-' operation. Transactions
 * now store the type inline as a string column, and the table is dropped.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('transactions', function (Blueprint $table) {
            $table->string('type', 20)->default(TransactionType::Deposit->value)->after('transaction_date');
        });

        // Carry existing rows over by the operation sign, which is the only part
        // of the old row the app ever relied on.
        if (Schema::hasTable('transaction_types')) {
            foreach (DB::table('transaction_types')->get() as $row) {
                DB::table('transactions')
                    ->where('transaction_type_id', $row->id)
                    ->update([
                        'type' => $row->operation === '+'
                            ? TransactionType::Deposit->value
                            : TransactionType::Withdrawal->value,
                    ]);
            }
        }

        Schema::table('transactions', function (Blueprint $table) {
            $table->dropForeign(['transaction_type_id']);
            $table->dropColumn('transaction_type_id');
        });

        Schema::dropIfExists('transaction_types');
    }

    public function down(): void
    {
        Schema::create('transaction_types', function (Blueprint $table) {
            $table->id();
            $table->foreignId('client_id')->nullable()->constrained('clients');
            $table->string('name', 60);
            $table->enum('operation', ['+', '-']);
            $table->softDeletes();
            $table->timestamps();
        });

        // Recreate one pair per client so the old FK can be satisfied.
        $typeIds = [];

        foreach (DB::table('clients')->pluck('id') as $clientId) {
            foreach ([['Deposit', '+'], ['Withdrawal', '-']] as [$name, $operation]) {
                $typeIds[$clientId][$operation] = DB::table('transaction_types')->insertGetId([
                    'client_id' => $clientId,
                    'name' => $name,
                    'operation' => $operation,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }

        Schema::table('transactions', function (Blueprint $table) {
            $table->foreignId('transaction_type_id')->nullable()->after('transaction_date');
        });

        foreach ($typeIds as $clientId => $byOperation) {
            foreach ($byOperation as $operation => $typeId) {
                DB::table('transactions')
                    ->where('client_id', $clientId)
                    ->where('type', $operation === '+'
                        ? TransactionType::Deposit->value
                        : TransactionType::Withdrawal->value)
                    ->update(['transaction_type_id' => $typeId]);
            }
        }

        Schema::table('transactions', function (Blueprint $table) {
            $table->dropColumn('type');
        });
    }
};
