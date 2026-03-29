<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class WeeklyReportMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        protected string $expensesPath,
        protected string $transactionsPath,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: 'تقرير أسبوعي - Dilwar');
    }

    public function content(): Content
    {
        return new Content(view: 'emails.weekly_report');
    }

    public function attachments(): array
    {
        return [
            Attachment::fromStorage($this->expensesPath)->as('expenses.xlsx'),
            Attachment::fromStorage($this->transactionsPath)->as('transactions.xlsx'),
        ];
    }
}
