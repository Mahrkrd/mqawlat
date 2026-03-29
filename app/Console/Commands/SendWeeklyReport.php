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
    protected $signature = 'report:send {frequency}';
    protected $description = 'Send expense and transaction reports to clients by frequency (daily, weekly, monthly)';

    public function handle(): void
    {
        $frequency = $this->argument('frequency');

        $clients = Client::where('email_report_enabled', true)
            ->where('email_report_frequency', $frequency)
            ->whereNotNull('email_report_address')
            ->get();

        foreach ($clients as $client) {
            $expensesPath = "exports/expenses-{$client->id}.xlsx";
            $transactionsPath = "exports/transactions-{$client->id}.xlsx";

            Excel::store(new ExpensesExport($client->id), $expensesPath);
            Excel::store(new TransactionsExport($client->id), $transactionsPath);

            Mail::to($client->email_report_address)->send(new WeeklyReportMail($expensesPath, $transactionsPath));

            $this->info("Report sent to {$client->email_report_address} ({$frequency})");
        }
    }
}
