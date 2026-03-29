<?php

namespace App\Console\Commands;

use App\Exports\ExpensesExport;
use App\Exports\TransactionsExport;
use App\Mail\WeeklyReportMail;
use App\Models\Client;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;
use Maatwebsite\Excel\Facades\Excel;

class SendWeeklyReport extends Command
{
    protected $signature = 'report:weekly';
    protected $description = 'Send weekly expense and transaction reports to clients';

    public function handle(): void
    {
        $clients = Client::whereNotNull('email')->get();

        foreach ($clients as $client) {
            $expensesPath = "exports/expenses-{$client->id}.xlsx";
            $transactionsPath = "exports/transactions-{$client->id}.xlsx";

            Excel::store(new ExpensesExport($client->id), $expensesPath);
            Excel::store(new TransactionsExport($client->id), $transactionsPath);

            Mail::to($client->email)->send(new WeeklyReportMail($expensesPath, $transactionsPath));

            $this->info("Report sent to {$client->email}");
        }
    }
}
