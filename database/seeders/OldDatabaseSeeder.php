<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use PDO;

class OldDatabaseSeeder extends Seeder
{
  /**
   * Copy data directly from the old 'dilwar' database into the new system.
   * Maps old table/column names to new ones.
   */
  public function run(): void
  {
    $oldDb = new PDO('mysql:host=127.0.0.1;port=3306;dbname=dilwar;charset=utf8mb4', 'root', '');
    $oldDb->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    DB::statement('SET FOREIGN_KEY_CHECKS=0');

    $this->copyClients($oldDb);
    $this->copyCurrencies($oldDb);
    $this->copyTransactionTypes($oldDb);
    $this->copyCustomers($oldDb);
    $this->copyExpenseCategories($oldDb);
    $this->copyExpenses($oldDb);
    $this->copyTransactions($oldDb);

    DB::statement('SET FOREIGN_KEY_CHECKS=1');

    $this->command->info('Old database import completed successfully!');
  }

  private function copyClients(PDO $oldDb): void
  {
    $rows = $oldDb->query("SELECT * FROM clients")->fetchAll(PDO::FETCH_ASSOC);
    foreach ($rows as $row) {

      DB::table('clients')->insert($row);
    }
    $this->command->info("  Imported clients: " . count($rows) . " rows");
  }

  private function copyCurrencies(PDO $oldDb): void
  {
    $rows = $oldDb->query("SELECT * FROM currencies")->fetchAll(PDO::FETCH_ASSOC);
    foreach ($rows as $row) {
      DB::table('currencies')->insert($row);
    }
    $this->command->info("  Imported currencies: " . count($rows) . " rows");
  }

  private function copyTransactionTypes(PDO $oldDb): void
  {
    $rows = $oldDb->query("SELECT * FROM transaction_types")->fetchAll(PDO::FETCH_ASSOC);
    foreach ($rows as $row) {
      DB::table('transaction_types')->insert($row);
    }
    $this->command->info("  Imported transaction_types: " . count($rows) . " rows");
  }

  private function copyCustomers(PDO $oldDb): void
  {
    $rows = $oldDb->query("SELECT * FROM customers")->fetchAll(PDO::FETCH_ASSOC);
    foreach ($rows as $row) {
      // Remove columns that cause issues in new schema
      unset($row['balance']);
      unset($row['login_email']);
      unset($row['password']);
      DB::table('customers')->insert($row);
    }
    $this->command->info("  Imported customers: " . count($rows) . " rows");
  }

  private function copyExpenseCategories(PDO $oldDb): void
  {
    $rows = $oldDb->query("SELECT * FROM expensive_categories")->fetchAll(PDO::FETCH_ASSOC);
    foreach ($rows as $row) {
      DB::table('expense_categories')->insert($row);
    }
    $this->command->info("  Imported expense_categories: " . count($rows) . " rows");
  }

  private function copyExpenses(PDO $oldDb): void
  {
    $rows = $oldDb->query("SELECT * FROM expensives")->fetchAll(PDO::FETCH_ASSOC);
    foreach ($rows as $row) {
      // Remap column names
      $row['category_id'] = $row['cat_id'];
      unset($row['cat_id']);
      $row['currency_id'] = $row['currencies_id'];
    
      unset($row['currencies_id']);

      DB::table('expenses')->insert($row);
    }
    $this->command->info("  Imported expenses: " . count($rows) . " rows");
  }

  private function copyTransactions(PDO $oldDb): void
  {
    $rows = $oldDb->query("SELECT * FROM transactions")->fetchAll(PDO::FETCH_ASSOC);
    foreach ($rows as $row) {
      // Remap column names
      $row['customer_id'] = $row['cus_id'];
      unset($row['cus_id']);
      $row['currency_id'] = $row['currencies_id'];
      unset($row['currencies_id']);

      DB::table('transactions')->insert($row);
    }
    $this->command->info("  Imported transactions: " . count($rows) . " rows");
  }
}
