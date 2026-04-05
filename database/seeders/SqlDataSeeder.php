<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SqlDataSeeder extends Seeder
{
  /**
   * Table name mappings: old SQL dump name => new system name.
   */
  private array $tableMappings = [
    'expensives' => 'expenses',
    'expensive_categories' => 'expense_categories',
  ];

  /**
   * Column name mappings per old table: old_column => new_column.
   */
  private array $columnMappings = [
    'expensives' => [
      'cat_id' => 'category_id',
      'currencies_id' => 'currency_id',
    ],
    'transactions' => [
      'cus_id' => 'customer_id',
      'currencies_id' => 'currency_id',
    ],
  ];

  /**
   * Tables to import from the SQL dump, in dependency order.
   */
  private array $tablesToImport = [
    'clients',
    'currencies',
    'transaction_types',
    'customers',
    'expensive_categories',
    'expensives',
    'transactions',
  ];

  public function run(): void
  {
    $sqlPath = database_path('u245899602_dilwar.sql');

    if (!file_exists($sqlPath)) {
      $this->command->error("SQL file not found: {$sqlPath}");
      return;
    }

    $content = file_get_contents($sqlPath);

    DB::statement('SET FOREIGN_KEY_CHECKS=0');

    foreach ($this->tablesToImport as $table) {
      $this->seedTable($content, $table);
    }

    DB::statement('SET FOREIGN_KEY_CHECKS=1');

    $this->command->info('SQL data import completed successfully!');
  }

  private function seedTable(string $content, string $oldTable): void
  {
    $newTable = $this->tableMappings[$oldTable] ?? $oldTable;
    $columnMap = $this->columnMappings[$oldTable] ?? [];

    $needle = "INSERT INTO `{$oldTable}` (";
    $offset = 0;
    $count = 0;

    while (($start = strpos($content, $needle, $offset)) !== false) {
      $end = $this->findStatementEnd($content, $start);
      $statement = substr($content, $start, $end - $start + 1);

      // Remap table name
      $statement = str_replace(
        "INSERT INTO `{$oldTable}`",
        "INSERT INTO `{$newTable}`",
        $statement
      );

      // Remap column names only in the header (before VALUES)
      if (!empty($columnMap)) {
        $valuesPos = strpos($statement, ') VALUES');
        if ($valuesPos !== false) {
          $header = substr($statement, 0, $valuesPos);
          $rest = substr($statement, $valuesPos);
          foreach ($columnMap as $oldCol => $newCol) {
            $header = str_replace("`{$oldCol}`", "`{$newCol}`", $header);
          }
          $statement = $header . $rest;
        }
      }

      // Apply value fixes for specific tables
      $statement = $this->applyValueFixes($newTable, $statement);

      DB::unprepared($statement);
      $count++;
      $offset = $end + 1;
    }

    $this->command->info("  Imported `{$newTable}` ({$count} INSERT statement(s))");
  }

  /**
   * Apply value fixes for known incompatibilities between old and new schema.
   */
  private function applyValueFixes(string $table, string $statement): string
  {
    if ($table === 'customers') {
      // Old DB allowed NULL balance, new schema requires NOT NULL (default 0).
      // Remove the `balance` column and its values so the DB default kicks in.
      $statement = $this->removeColumn($statement, 'balance');

      // Old DB has duplicate login_email values — remove the unique column
      // and its values so they don't violate the UNIQUE constraint.
      $statement = $this->removeColumn($statement, 'login_email');
    }

    return $statement;
  }

  /**
   * Remove a column and its corresponding values from an INSERT statement.
   */
  private function removeColumn(string $statement, string $column): string
  {
    // Split at ") VALUES" or ") VALUES\n"
    $valuesPos = strpos($statement, ') VALUES');
    if ($valuesPos === false) {
      return $statement;
    }

    $headerPart = substr($statement, 0, $valuesPos + 1); // includes the closing )
    $valuesPart = substr($statement, $valuesPos + 1);     // " VALUES\n(...)"

    // Find the column index
    preg_match_all('/`([^`]+)`/', $headerPart, $matches);
    $columns = $matches[1];
    $colIndex = array_search($column, $columns);

    if ($colIndex === false) {
      return $statement;
    }

    // Remove column from header
    $headerPart = preg_replace('/,?\s*`' . preg_quote($column, '/') . '`/', '', $headerPart, 1);
    // Fix leading comma if it was the first column removed
    $headerPart = preg_replace('/\(\s*,/', '(', $headerPart);

    // Remove the corresponding value from each row tuple
    // Parse value rows: find each (...) group
    $valuesPart = preg_replace_callback(
      '/\(([^()]*(?:\'(?:[^\'\\\\]|\\\\.)*\'[^()]*)*)\)/',
      function ($match) use ($colIndex) {
        $inner = $match[1];
        $values = $this->splitSqlValues($inner);
        if (isset($values[$colIndex])) {
          array_splice($values, $colIndex, 1);
        }
        return '(' . implode(', ', $values) . ')';
      },
      $valuesPart
    );

    return $headerPart . $valuesPart;
  }

  /**
   * Split comma-separated SQL values, respecting quoted strings.
   */
  private function splitSqlValues(string $inner): array
  {
    $values = [];
    $current = '';
    $inString = false;
    $stringChar = '';
    $len = strlen($inner);

    for ($i = 0; $i < $len; $i++) {
      $char = $inner[$i];

      if ($inString) {
        $current .= $char;
        if ($char === '\\' && $i + 1 < $len) {
          $current .= $inner[++$i];
          continue;
        }
        if ($char === $stringChar) {
          $inString = false;
        }
      } else {
        if ($char === '\'' || $char === '"') {
          $inString = true;
          $stringChar = $char;
          $current .= $char;
        } elseif ($char === ',') {
          $values[] = trim($current);
          $current = '';
          continue;
        } else {
          $current .= $char;
        }
      }
    }

    $values[] = trim($current);

    return $values;
  }

  /**
   * Find the end position of an SQL INSERT statement,
   * properly handling quoted strings so semicolons inside values are skipped.
   */
  private function findStatementEnd(string $content, int $start): int
  {
    $len = strlen($content);
    $inString = false;
    $stringChar = '';

    for ($i = $start; $i < $len; $i++) {
      $char = $content[$i];

      if ($inString) {
        if ($char === '\\') {
          $i++; // Skip escaped character
          continue;
        }
        if ($char === $stringChar) {
          // Handle doubled quotes (e.g., '' inside a string)
          if ($i + 1 < $len && $content[$i + 1] === $stringChar) {
            $i++;
            continue;
          }
          $inString = false;
        }
      } else {
        if ($char === '\'' || $char === '"') {
          $inString = true;
          $stringChar = $char;
        } elseif ($char === ';') {
          return $i;
        }
      }
    }

    return $len - 1;
  }
}
