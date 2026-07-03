@php
    $lang = in_array($lang ?? 'ar', ['ar', 'ckb', 'en'], true) ? $lang : 'ar';
    app()->setLocale($lang);

    $T = [
        'ar' => [
            'title' => 'كشف معاملات الفاتورة',
            'invoice_no' => 'رقم الفاتورة',
            'customer' => 'العميل',
            'date' => 'التاريخ',
            'issued_on' => 'تاريخ الإصدار',
            'phone' => 'الهاتف',
            'address' => 'العنوان',
            'currency' => 'العملة',
            'status' => 'الحالة',
            'paid' => 'مدفوع',
            'unpaid' => 'غير مدفوع',
            'summary' => 'ملخص التقرير',
            'summary_text' => 'سجل كامل بالمعاملات المرتبطة بهذه الفاتورة كما هو مثبت في النظام.',
            'ref_col' => 'المرجع',
            'type_col' => 'النوع',
            'currency_col' => 'العملة',
            'date_col' => 'التاريخ',
            'amount_col' => 'المبلغ',
            'count' => 'عدد المعاملات',
            'sum' => 'إجمالي المبالغ',
            'no_tx' => 'لا توجد معاملات مرتبطة بهذه الفاتورة',
            'signature' => 'توقيع المستلم',
            'auth_sig' => 'اعتماد الشركة',
            'thank_you' => 'شكراً لتعاملكم معنا',
            'page' => 'صفحة',
            'of' => 'من',
            'deposit' => 'إيداع',
            'withdrawal' => 'سحب',
            'currency_usd' => 'دولار أمريكي',
            'currency_iqd' => 'دينار عراقي',
        ],
        'ckb' => [
            'title' => 'ڕاپۆرتی مامەڵەکانی پسوڵە',
            'invoice_no' => 'ژمارەی پسوڵە',
            'customer' => 'کڕیار',
            'date' => 'بەروار',
            'issued_on' => 'بەرواری دەرکردن',
            'phone' => 'تەلەفۆن',
            'address' => 'ناونیشان',
            'currency' => 'دراو',
            'status' => 'بارودۆخ',
            'paid' => 'پارەی دراوە',
            'unpaid' => 'پارەی نەدراوە',
            'summary' => 'پوختەی ڕاپۆرت',
            'summary_text' => 'تۆمارێکی تەواو لە مامەڵە پەیوەندیدارەکان بەو پسوڵەیە وەک لە سیستەمدا تۆمار کراوە.',
            'ref_col' => 'ژمارە',
            'type_col' => 'جۆر',
            'currency_col' => 'دراو',
            'date_col' => 'بەروار',
            'amount_col' => 'بڕ',
            'count' => 'ژمارەی مامەڵەکان',
            'sum' => 'کۆی بڕەکان',
            'no_tx' => 'هیچ مامەڵەیەک بەو پسوڵەیەوە نەبەستراوە',
            'signature' => 'واژۆی وەرگر',
            'auth_sig' => 'پەسەندکردنی کۆمپانیا',
            'thank_you' => 'سوپاس بۆ مامەڵەکانتان',
            'page' => 'لاپەڕە',
            'of' => 'لە',
            'deposit' => 'سپاردن (ئیداع)',
            'withdrawal' => 'کێشان (سەحب)',
            'currency_usd' => 'دۆلارێ ئەمریکی',
            'currency_iqd' => 'دیناری عێراقی',
        ],
        'en' => [
            'title' => 'Invoice transaction report',
            'invoice_no' => 'Invoice No.',
            'customer' => 'Customer',
            'date' => 'Date',
            'issued_on' => 'Issue date',
            'phone' => 'Phone',
            'address' => 'Address',
            'currency' => 'Currency',
            'status' => 'Status',
            'paid' => 'Paid',
            'unpaid' => 'Unpaid',
            'summary' => 'Report summary',
            'summary_text' => 'Complete record of transactions linked to this invoice as recorded in the system.',
            'ref_col' => 'Reference',
            'type_col' => 'Type',
            'currency_col' => 'Currency',
            'date_col' => 'Date',
            'amount_col' => 'Amount',
            'count' => 'Transaction count',
            'sum' => 'Total amount',
            'no_tx' => 'No transactions linked to this invoice',
            'signature' => 'Recipient signature',
            'auth_sig' => 'Company authorization',
            'thank_you' => 'Thank you for your business',
            'page' => 'Page',
            'of' => 'of',
            'deposit' => 'Deposit',
            'withdrawal' => 'Withdrawal',
            'currency_usd' => 'US Dollar',
            'currency_iqd' => 'Iraqi Dinar',
        ],
    ][$lang];

    $resolveTransactionType = function ($type) use ($T) {
        if (! $type) {
            return '-';
        }
        if ($type->operation === '+') {
            return $T['deposit'];
        }
        if ($type->operation === '-') {
            return $T['withdrawal'];
        }
        return $type->name;
    };

    $resolveCurrency = function ($currency) use ($T) {
        if (! $currency) {
            return '-';
        }
        $normalized = strtolower(trim($currency->name));
        if (in_array($normalized, ['dollar', 'dollars', 'usd', '$'], true)) {
            return $T['currency_usd'];
        }
        if (in_array($normalized, ['dinar', 'dinars', 'iqd'], true)) {
            return $T['currency_iqd'];
        }
        return $currency->name;
    };

    $generatedAt = now()->translatedFormat('j F Y');
    $invoiceDate = $invoice->date?->translatedFormat('j F Y') ?? '-';
    $txCount = $invoice->transactions->count();
    $txSum = (float) $invoice->transactions->sum('amount');
    $isPaid = $invoice->payment_status === 'paid';
    $currencyName = $resolveCurrency($invoice->currency);
@endphp
<!DOCTYPE html>
<html dir="{{ $lang === 'en' ? 'ltr' : 'rtl' }}" lang="{{ $lang }}">
<head>
    <meta charset="UTF-8">
    <title>{{ $T['title'] }} {{ $invoice->ref }}</title>
    <style>
        @page { margin: 0; }
        body {
            margin: 0;
            color: #172033;
            font-family: vazirmatn, sans-serif;
            font-size: 10.5pt;
            line-height: 1.6;
            background: #ffffff;
        }
        table { border-collapse: collapse; }
        .page { padding: 58mm 13mm 20mm 13mm; }

        .hero {
            background: #0f172a;
            color: #ffffff;
            padding: 10mm 13mm 8mm 13mm;
            border-bottom: 1pt solid #111c31;
        }
        .hero table { width: 100%; }
        .hero td { vertical-align: top; }
        .eyebrow {
            color: #93c5fd;
            font-size: 8pt;
            letter-spacing: 2pt;
            text-transform: uppercase;
            margin-bottom: 1.5mm;
        }
        .hero-title {
            font-size: 22pt;
            font-weight: bold;
            line-height: 1.1;
            margin-bottom: 2mm;
        }
        .hero-meta {
            color: #cbd5e1;
            font-size: 9pt;
            line-height: 1.8;
        }
        .hero-logo { text-align: left; }
        .hero-logo img {
            max-width: 58mm;
            max-height: 22mm;
        }

        .summary-strip {
            background: #f8fafc;
            border-bottom: 1pt solid #dbe4f0;
            padding: 5mm 13mm;
        }
        .summary-strip table { width: 100%; }
        .summary-strip td { vertical-align: middle; }
        .summary-label {
            color: #64748b;
            font-size: 8pt;
            letter-spacing: 1.6pt;
            text-transform: uppercase;
        }
        .summary-value {
            font-size: 16pt;
            font-weight: bold;
            color: #0f172a;
            margin-top: 1mm;
        }
        .summary-side { text-align: left; }
        .status-pill {
            display: inline-block;
            margin-top: 2mm;
            padding: 2mm 5mm;
            border-radius: 999px;
            font-size: 8.5pt;
            font-weight: bold;
            border: 0.5pt solid transparent;
        }
        .status-paid {
            background: #dcfce7;
            border-color: #86efac;
            color: #166534;
        }
        .status-unpaid {
            background: #fee2e2;
            border-color: #fecaca;
            color: #991b1b;
        }

        .overview-grid {
            width: 100%;
            margin-bottom: 5mm;
        }
        .overview-grid td {
            width: 33.33%;
            padding: 0 2mm;
            vertical-align: top;
        }
        .stat {
            background: #f8fafc;
            border: 0.75pt solid #dbe4f0;
            border-radius: 4mm;
            padding: 4mm;
            min-height: 23mm;
        }
        .stat-label {
            color: #64748b;
            font-size: 8pt;
            letter-spacing: 1pt;
            text-transform: uppercase;
            margin-bottom: 2mm;
        }
        .stat-value {
            color: #0f172a;
            font-size: 12pt;
            font-weight: bold;
            line-height: 1.35;
        }
        .stat-note {
            color: #64748b;
            font-size: 8.5pt;
            margin-top: 1mm;
        }

        .info-grid {
            width: 100%;
            margin-top: 5mm;
        }
        .info-grid td {
            width: 50%;
            vertical-align: top;
            padding: 0 2mm;
        }
        .info-card {
            border: 0.75pt solid #dbe4f0;
            border-radius: 4mm;
            background: #ffffff;
            min-height: 37mm;
        }
        .info-card .head {
            padding: 4mm 4.5mm 2.5mm 4.5mm;
            border-bottom: 0.75pt solid #edf2f7;
            background: #f8fafc;
        }
        .info-card .head .title {
            font-size: 10pt;
            font-weight: bold;
            color: #0f172a;
        }
        .info-card .body { padding: 4mm 4.5mm; }
        .entity-name {
            font-size: 12pt;
            font-weight: bold;
            color: #0f172a;
            margin-bottom: 2mm;
        }
        .muted-line {
            color: #475569;
            font-size: 9.2pt;
            line-height: 1.8;
        }
        .meta-table { width: 100%; }
        .meta-table td {
            padding: 1.3mm 0;
            font-size: 9.3pt;
            vertical-align: top;
        }
        .meta-table .label {
            color: #64748b;
            width: 35%;
        }
        .meta-table .value {
            color: #0f172a;
            font-weight: 600;
            text-align: left;
        }

        .section {
            border: 0.75pt solid #dbe4f0;
            border-radius: 5mm;
            overflow: hidden;
            background: #ffffff;
            margin-top: 5mm;
        }
        .section-head {
            padding: 4mm 4.5mm 2.5mm 4.5mm;
            border-bottom: 0.75pt solid #e2e8f0;
            background: #ffffff;
        }
        .section-title {
            font-size: 11pt;
            font-weight: bold;
            color: #0f172a;
        }
        .section-subtitle {
            color: #64748b;
            font-size: 8.5pt;
            margin-top: 1mm;
        }

        .tx {
            width: 100%;
            border-collapse: collapse;
        }
        .tx thead th {
            background: #0f172a;
            color: #ffffff;
            padding: 3.2mm 4mm;
            font-size: 9pt;
            font-weight: bold;
            text-align: right;
        }
        .tx thead th.amount,
        .tx tbody td.amount {
            text-align: left;
            width: 34mm;
        }
        .tx tbody td {
            padding: 3.5mm 4mm;
            border-bottom: 0.75pt solid #edf2f7;
            font-size: 9.8pt;
            vertical-align: middle;
        }
        .tx tbody tr:nth-child(even) td { background: #f8fafc; }
        .tx tbody td.ref {
            color: #172033;
            font-weight: 600;
        }
        .tx tbody td.amount {
            color: #0f172a;
            font-weight: bold;
        }
        .tx .empty td {
            text-align: center;
            color: #94a3b8;
            padding: 8mm;
            font-style: italic;
            background: #ffffff;
        }

        .bottom-grid {
            width: 100%;
            margin-top: 5mm;
        }
        .bottom-grid td {
            vertical-align: top;
            padding: 0;
        }
        .bottom-grid .notes-cell {
            width: 52%;
            padding-left: 2.5mm;
        }
        .bottom-grid .totals-cell {
            width: 48%;
            padding-right: 2.5mm;
        }
        .notes-card {
            background: #f8fafc;
            border: 0.75pt solid #dbe4f0;
            border-radius: 4mm;
            padding: 4mm 4.5mm;
        }
        .notes-title {
            font-size: 10pt;
            font-weight: bold;
            color: #0f172a;
            margin-bottom: 2mm;
        }
        .notes-text {
            color: #475569;
            font-size: 9pt;
            line-height: 1.8;
        }
        .totals-card {
            border: 0.75pt solid #dbe4f0;
            border-radius: 4mm;
            overflow: hidden;
            background: #ffffff;
        }
        .totals-summary {
            padding: 4mm 4.5mm 3mm 4.5mm;
            border-bottom: 0.75pt solid #edf2f7;
            background: #ffffff;
        }
        .totals-summary .title {
            font-size: 10pt;
            font-weight: bold;
            color: #0f172a;
        }
        .totals-summary .copy {
            margin-top: 1mm;
            color: #64748b;
            font-size: 8.5pt;
            line-height: 1.7;
        }
        .totals { width: 100%; }
        .totals td {
            padding: 2.8mm 4.5mm;
            font-size: 9.8pt;
            border-bottom: 0.75pt solid #edf2f7;
        }
        .totals .label { color: #64748b; }
        .totals .value {
            text-align: left;
            font-weight: 600;
            color: #172033;
        }
        .totals .grand td {
            background: #0f172a;
            color: #ffffff;
            font-size: 12pt;
            font-weight: bold;
            border-bottom: 0;
            padding-top: 4.5mm;
            padding-bottom: 4.5mm;
        }
        .totals .grand .value {
            font-size: 15pt;
            color: #ffffff;
        }
        .totals .currency {
            font-size: 9pt;
            font-weight: normal;
            color: #cbd5e1;
        }

        .signature-wrap {
            width: 100%;
            margin-top: 10mm;
        }
        .signature-wrap td {
            width: 50%;
            vertical-align: bottom;
            padding: 0;
        }
        .signature-line {
            width: 62mm;
            margin: 0 auto;
            padding-top: 2mm;
            border-top: 0.75pt solid #1f2937;
            text-align: center;
            font-size: 9.5pt;
            color: #475569;
        }
        .stamp-box { text-align: left; }
        .stamp-box img {
            max-width: 33mm;
            max-height: 33mm;
            opacity: 0.86;
        }

        .closing {
            margin-top: 8mm;
            padding-top: 4mm;
            border-top: 0.75pt dashed #cbd5e1;
            text-align: center;
            color: #64748b;
            font-size: 9.5pt;
        }

        .footer-line {
            color: #94a3b8;
            font-size: 8pt;
            border-top: 0.75pt solid #e2e8f0;
            padding: 3mm 13mm 0 13mm;
        }
        .footer-line table { width: 100%; }
        .footer-line td { padding: 0; }
        .footer-line .left { text-align: left; }
    </style>
</head>
<body>
<htmlpageheader name="page-head">
    <div class="hero">
        <table>
            <tr>
                <td style="width: 64%;">
                    <div class="eyebrow">{{ $T['title'] }}</div>
                    <div class="hero-title">{{ $client->name ?? 'Dilwar' }}</div>
                    <div class="hero-meta">
                        @if(!empty($client->phone)){{ $T['phone'] }}: {{ $client->phone }}<br>@endif
                        @if(!empty($client->address)){{ $client->address }}@endif
                    </div>
                </td>
                <td class="hero-logo" style="width: 36%;">
                    @if($client->report_header_bg && file_exists(storage_path('app/public/' . $client->report_header_bg)))
                        <img src="{{ storage_path('app/public/' . $client->report_header_bg) }}" alt="">
                    @endif
                </td>
            </tr>
        </table>
    </div>
    <div class="summary-strip">
        <table>
            <tr>
                <td>
                    <div class="summary-label">{{ $T['invoice_no'] }}</div>
                    <div class="summary-value">#{{ $invoice->ref }}</div>
                </td>
                <td class="summary-side">
                    <div class="summary-label">{{ $T['issued_on'] }}</div>
                    <div class="summary-value" style="font-size: 12pt;">{{ $invoiceDate }}</div>
                    <span class="status-pill {{ $isPaid ? 'status-paid' : 'status-unpaid' }}">
                        {{ $isPaid ? $T['paid'] : $T['unpaid'] }}
                    </span>
                </td>
            </tr>
        </table>
    </div>
</htmlpageheader>

<htmlpagefooter name="page-foot">
    <div class="footer-line">
        <table>
            <tr>
                <td>{{ $T['issued_on'] }}: {{ $generatedAt }} · {{ $invoice->ref }}</td>
                <td class="left">{{ $T['page'] }} {PAGENO} {{ $T['of'] }} {nbpg}</td>
            </tr>
        </table>
    </div>
</htmlpagefooter>

<sethtmlpageheader name="page-head" page="ALL" value="ON" show-this-page="1" />
<sethtmlpagefooter name="page-foot" page="ALL" value="ON" />

<div class="page">
    <table class="overview-grid">
        <tr>
            <td>
                <div class="stat">
                    <div class="stat-label">{{ $T['count'] }}</div>
                    <div class="stat-value">{{ $txCount }}</div>
                    <div class="stat-note">{{ $T['summary_text'] }}</div>
                </div>
            </td>
            <td>
                <div class="stat">
                    <div class="stat-label">{{ $T['currency'] }}</div>
                    <div class="stat-value">{{ $currencyName }}</div>
                    <div class="stat-note">{{ $T['status'] }}: {{ $isPaid ? $T['paid'] : $T['unpaid'] }}</div>
                </div>
            </td>
            <td>
                <div class="stat" style="background: #eff6ff; border-color: #bfdbfe;">
                    <div class="stat-label">{{ $T['sum'] }}</div>
                    <div class="stat-value">{{ number_format($txSum, 2) }}</div>
                    <div class="stat-note">{{ $currencyName }}</div>
                </div>
            </td>
        </tr>
    </table>

    <table class="info-grid">
        <tr>
            <td>
                <div class="info-card">
                    <div class="head">
                        <div class="title">{{ $T['customer'] }}</div>
                    </div>
                    <div class="body">
                        <div class="entity-name">{{ $invoice->customer?->name ?? '-' }}</div>
                        @if($invoice->customer?->phone)
                            <div class="muted-line">{{ $T['phone'] }}: {{ $invoice->customer->phone }}</div>
                        @endif
                        @if($invoice->customer?->address)
                            <div class="muted-line">{{ $T['address'] }}: {{ $invoice->customer->address }}</div>
                        @endif
                    </div>
                </div>
            </td>
            <td>
                <div class="info-card">
                    <div class="head">
                        <div class="title">{{ $T['summary'] }}</div>
                    </div>
                    <div class="body">
                        <table class="meta-table">
                            <tr>
                                <td class="label">{{ $T['invoice_no'] }}</td>
                                <td class="value">#{{ $invoice->ref }}</td>
                            </tr>
                            <tr>
                                <td class="label">{{ $T['date'] }}</td>
                                <td class="value">{{ $invoiceDate }}</td>
                            </tr>
                            <tr>
                                <td class="label">{{ $T['currency'] }}</td>
                                <td class="value">{{ $currencyName }}</td>
                            </tr>
                            <tr>
                                <td class="label">{{ $T['status'] }}</td>
                                <td class="value">{{ $isPaid ? $T['paid'] : $T['unpaid'] }}</td>
                            </tr>
                        </table>
                    </div>
                </div>
            </td>
        </tr>
    </table>

    <div class="section">
        <div class="section-head">
            <div class="section-title">{{ $T['title'] }}</div>
            <div class="section-subtitle">{{ $T['summary_text'] }}</div>
        </div>
        @if($txCount > 0)
            <table class="tx">
                <thead>
                    <tr>
                        <th>{{ $T['ref_col'] }}</th>
                        <th>{{ $T['type_col'] }}</th>
                        <th>{{ $T['currency_col'] }}</th>
                        <th>{{ $T['date_col'] }}</th>
                        <th class="amount">{{ $T['amount_col'] }}</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($invoice->transactions as $transaction)
                        <tr>
                            <td class="ref">{{ $transaction->ref }}</td>
                            <td>{{ $resolveTransactionType($transaction->transactionType) }}</td>
                            <td>{{ $resolveCurrency($transaction->currency) }}</td>
                            <td>{{ $transaction->transaction_date?->translatedFormat('j F Y') ?? '-' }}</td>
                            <td class="amount">{{ number_format($transaction->amount, 2) }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        @else
            <table class="tx">
                <tbody>
                    <tr class="empty">
                        <td colspan="5">{{ $T['no_tx'] }}</td>
                    </tr>
                </tbody>
            </table>
        @endif
    </div>

    <table class="bottom-grid">
        <tr>
            <td class="notes-cell">
                <div class="notes-card">
                    <div class="notes-title">{{ $T['summary'] }}</div>
                    <div class="notes-text">{{ $T['summary_text'] }}</div>
                </div>
            </td>
            <td class="totals-cell">
                <div class="totals-card">
                    <div class="totals-summary">
                        <div class="title">{{ $T['summary'] }}</div>
                        <div class="copy">{{ $T['summary_text'] }}</div>
                    </div>
                    <table class="totals">
                        <tr>
                            <td class="label">{{ $T['count'] }}</td>
                            <td class="value">{{ $txCount }}</td>
                        </tr>
                        <tr>
                            <td class="label">{{ $T['currency'] }}</td>
                            <td class="value">{{ $currencyName }}</td>
                        </tr>
                        <tr class="grand">
                            <td>{{ $T['sum'] }}</td>
                            <td class="value">
                                {{ number_format($txSum, 2) }}
                                <span class="currency">{{ $currencyName }}</span>
                            </td>
                        </tr>
                    </table>
                </div>
            </td>
        </tr>
    </table>

    <table class="signature-wrap">
        <tr>
            <td>
                <div class="signature-line">{{ $T['signature'] }}</div>
            </td>
            <td class="stamp-box">
                @if($client->report_stamp && file_exists(storage_path('app/public/' . $client->report_stamp)))
                    <img src="{{ storage_path('app/public/' . $client->report_stamp) }}" alt="">
                @else
                    <div class="signature-line" style="margin-left: 0;">{{ $T['auth_sig'] }}</div>
                @endif
            </td>
        </tr>
    </table>

    <div class="closing">{{ $T['thank_you'] }}</div>
</div>
</body>
</html>