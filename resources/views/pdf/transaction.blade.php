<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
    <meta charset="UTF-8">
    <style>
        * { font-family: 'DejaVu Sans', sans-serif; }
        body { direction: rtl; padding: 20px; font-size: 12px; }
        .header { text-align: center; margin-bottom: 20px; }
        .header-bg { width: 100%; max-height: 150px; object-fit: cover; }
        .info-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        .info-table td { padding: 8px 12px; border: 1px solid #d1d5db; }
        .info-table .label { font-weight: bold; background: #f3f4f6; width: 200px; }
        .transactions-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        .transactions-table th, .transactions-table td { border: 1px solid #d1d5db; padding: 8px 12px; text-align: right; }
        .transactions-table th { background: #1f2937; color: white; }
        .signature-line { border-top: 1px solid #000; width: 200px; text-align: center; padding-top: 5px; margin-top: 60px; }
    </style>
</head>
<body>
    @if($client->report_header_bg)
        <div class="header">
            <img src="{{ storage_path('app/public/' . $client->report_header_bg) }}" class="header-bg" alt="Header">
        </div>
    @endif

    <h2 style="text-align: center;">كشف معاملات - فاتورة {{ $invoice->ref }}</h2>

    <table class="info-table">
        <tr>
            <td class="label">العميل:</td>
            <td>{{ $invoice->customer?->name ?? '-' }}</td>
        </tr>
        <tr>
            <td class="label">رقم الفاتورة:</td>
            <td>{{ $invoice->ref }}</td>
        </tr>
        <tr>
            <td class="label">التاريخ:</td>
            <td>{{ $invoice->date?->format('Y-m-d') ?? '-' }}</td>
        </tr>
    </table>

    @if($invoice->transactions->count() > 0)
    <table class="transactions-table">
        <thead>
            <tr>
                <th>رقم المعاملة</th>
                <th>نوع العملية</th>
                <th>المبلغ</th>
                <th>العملة</th>
                <th>التاريخ</th>
            </tr>
        </thead>
        <tbody>
            @foreach($invoice->transactions as $transaction)
            <tr>
                <td>{{ $transaction->ref }}</td>
                <td>{{ $transaction->transactionType?->name }}</td>
                <td>{{ number_format($transaction->amount, 2) }}</td>
                <td>{{ $transaction->currency?->name }}</td>
                <td>{{ $transaction->transaction_date?->format('Y-m-d') }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
    @else
    <p style="text-align: center;">لا توجد معاملات مرتبطة بهذه الفاتورة</p>
    @endif

    <table style="width: 100%;">
        <tr>
            <td style="text-align: right;">
                <div class="signature-line">التوقيع</div>
            </td>
            <td style="text-align: left;">
                @if($client->report_stamp)
                    <img src="{{ storage_path('app/public/' . $client->report_stamp) }}" style="max-width: 150px;" alt="Stamp">
                @endif
            </td>
        </tr>
    </table>
</body>
</html>
