@php
    $lang = in_array($lang ?? 'ar', ['ar', 'ckb', 'en'], true) ? $lang : 'ar';
    app()->setLocale($lang);

    $T = [
        'ar' => [
            'invoice' => 'فاتورة',
            'invoice_no' => 'رقم الفاتورة',
            'date' => 'التاريخ',
            'issue_date' => 'تاريخ الإصدار',
            'bill_to' => 'بيانات العميل',
            'phone' => 'الهاتف',
            'address' => 'العنوان',
            'currency' => 'العملة',
            'status' => 'الحالة',
            'paid' => 'مدفوع',
            'unpaid' => 'غير مدفوع',
            'shipment' => 'تفاصيل الشحنة',
            'shipment_summary' => 'معلومات الشحنة المرتبطة بهذه الفاتورة',
            'company_rep' => 'مندوب الشركة',
            'driver' => 'اسم السائق',
            'plate' => 'رقم السيارة',
            'manifest' => 'رقم المانيفست',
            'product' => 'نوع المنتج',
            'fees' => 'تفاصيل الرسوم',
            'fees_summary' => 'تفصيل الرسوم المعتمدة في هذه الفاتورة',
            'item_no' => '#',
            'description' => 'البيان',
            'qty' => 'الكمية',
            'unit_price' => 'سعر الوحدة',
            'amount' => 'المبلغ',
            'line_items' => 'عدد البنود',
            'subtotal' => 'المجموع الفرعي',
            'discount' => 'الخصم',
            'tax' => 'الضريبة',
            'total_due' => 'الإجمالي المستحق',
            'no_fees' => 'لا توجد رسوم مسجلة',
            'summary' => 'ملخص الفاتورة',
            'summary_text' => 'تم إعداد هذه الفاتورة وفق البيانات المعتمدة في النظام، ويظهر أدناه إجمالي الرسوم المستحقة.',
            'signature' => 'توقيع المستلم',
            'auth_sig' => 'اعتماد الشركة',
            'thank_you' => 'شكراً لتعاملكم معنا',
            'notes' => 'ملاحظات',
            'notes_text' => 'يرجى مراجعة البيانات والمبالغ قبل الاعتماد النهائي، والاحتفاظ بهذه الفاتورة كمرجع رسمي.',
            'page' => 'صفحة',
            'of' => 'من',
            'currency_usd' => 'دولار أمريكي',
            'currency_iqd' => 'دينار عراقي',
        ],
        'ckb' => [
            'invoice' => 'پسوڵە',
            'invoice_no' => 'ژمارەی پسوڵە',
            'date' => 'بەروار',
            'issue_date' => 'بەرواری دەرکردن',
            'bill_to' => 'زانیاریی کڕیار',
            'phone' => 'تەلەفۆن',
            'address' => 'ناونیشان',
            'currency' => 'دراو',
            'status' => 'بارودۆخ',
            'paid' => 'پارەی دراوە',
            'unpaid' => 'پارەی نەدراوە',
            'shipment' => 'وردەکارییەکانی بارهێنان',
            'shipment_summary' => 'زانیاریی بارهێنانە پەیوەندیدارەکان بەو پسوڵەیە',
            'company_rep' => 'نوێنەری کۆمپانیا',
            'driver' => 'ناوی شۆفێر',
            'plate' => 'ژمارەی ئۆتۆمبێل',
            'manifest' => 'ژمارەی مانیفێست',
            'product' => 'جۆری بەرهەم',
            'fees' => 'وردەکاریی کرێکان',
            'fees_summary' => 'وردەکاریی ئەو کرێیانەی لەم پسوڵەیەدا تۆمار کراون',
            'item_no' => '#',
            'description' => 'پێناسە',
            'qty' => 'بڕ',
            'unit_price' => 'نرخی یەکە',
            'amount' => 'کۆ',
            'line_items' => 'ژمارەی بڕگەکان',
            'subtotal' => 'کۆی بەشەکان',
            'discount' => 'داشکاندن',
            'tax' => 'باج',
            'total_due' => 'کۆی گشتی',
            'no_fees' => 'هیچ کرێیەک تۆمار نەکراوە',
            'summary' => 'پوختەی پسوڵە',
            'summary_text' => 'ئەم پسوڵەیە بە پشتبەستن بە داتاکانی سیستەم ئامادە کراوە و کۆی گشتیی خەرجییەکان لە خوارەوە پیشان دەدرێت.',
            'signature' => 'واژۆی وەرگر',
            'auth_sig' => 'پەسەندکردنی کۆمپانیا',
            'thank_you' => 'سوپاس بۆ مامەڵەکانتان',
            'notes' => 'تێبینی',
            'notes_text' => 'تکایە داتاو بڕەکان پێش پەسەندکردنی کۆتایی بپشکنە و ئەم پسوڵەیە وەک سەرچاوەی فەرمی بپارێزە.',
            'page' => 'لاپەڕە',
            'of' => 'لە',
            'currency_usd' => 'دۆلارێ ئەمریکی',
            'currency_iqd' => 'دیناری عێراقی',
        ],
        'en' => [
            'invoice' => 'Invoice',
            'invoice_no' => 'Invoice No.',
            'date' => 'Date',
            'issue_date' => 'Issue date',
            'bill_to' => 'Customer details',
            'phone' => 'Phone',
            'address' => 'Address',
            'currency' => 'Currency',
            'status' => 'Status',
            'paid' => 'Paid',
            'unpaid' => 'Unpaid',
            'shipment' => 'Shipment details',
            'shipment_summary' => 'Shipment information linked to this invoice',
            'company_rep' => 'Company representative',
            'driver' => 'Driver name',
            'plate' => 'Car plate',
            'manifest' => 'Manifest number',
            'product' => 'Product type',
            'fees' => 'Fee details',
            'fees_summary' => 'Fee breakdown for this invoice',
            'item_no' => '#',
            'description' => 'Description',
            'qty' => 'Qty',
            'unit_price' => 'Unit price',
            'amount' => 'Amount',
            'line_items' => 'Line items',
            'subtotal' => 'Subtotal',
            'discount' => 'Discount',
            'tax' => 'Tax',
            'total_due' => 'Total due',
            'no_fees' => 'No fees recorded',
            'summary' => 'Invoice summary',
            'summary_text' => 'This invoice was prepared from approved system data. Total fees due are shown below.',
            'signature' => 'Recipient signature',
            'auth_sig' => 'Company authorization',
            'thank_you' => 'Thank you for your business',
            'notes' => 'Notes',
            'notes_text' => 'Please review the data and amounts before final approval, and keep this invoice as an official reference.',
            'page' => 'Page',
            'of' => 'of',
            'currency_usd' => 'US Dollar',
            'currency_iqd' => 'Iraqi Dinar',
        ],
    ][$lang];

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

    $feeLabels = [
        'ar' => [
            'fee_customs' => 'رسوم الجمارك',
            'fee_export_price' => 'سعر التصدير',
            'fee_declaration' => 'رسوم البيان',
            'fee_worker' => 'أجور العمال',
            'fee_sgs' => 'فحص SGS',
            'fee_discovery' => 'كلفة الكشف',
            'fee_name_change' => 'تغيير الاسم',
            'fee_discovery_tasreha' => 'كشف تصريح',
            'fee_other' => 'مصاريف أخرى',
            'fee_customs_penalty' => 'غرامة جمركية',
            'fee_dp' => 'رسوم DP',
        ],
        'ckb' => [
            'fee_customs' => 'کرێی گومرگ',
            'fee_export_price' => 'نرخی هەناردەکردن',
            'fee_declaration' => 'کرێی ڕاگەیاندن',
            'fee_worker' => 'کرێی کرێکار',
            'fee_sgs' => 'پشکنینی SGS',
            'fee_discovery' => 'تێچووی پشکنین',
            'fee_name_change' => 'گۆڕینی ناو',
            'fee_discovery_tasreha' => 'پشکنینی مۆڵەت',
            'fee_other' => 'خەرجی تر',
            'fee_customs_penalty' => 'سزای گومرگ',
            'fee_dp' => 'کرێی DP',
        ],
        'en' => [
            'fee_customs' => 'Customs fee',
            'fee_export_price' => 'Export price',
            'fee_declaration' => 'Declaration fee',
            'fee_worker' => 'Worker cost',
            'fee_sgs' => 'SGS inspection',
            'fee_discovery' => 'Discovery cost',
            'fee_name_change' => 'Name change',
            'fee_discovery_tasreha' => 'Discovery tasreha',
            'fee_other' => 'Other expenses',
            'fee_customs_penalty' => 'Customs penalty',
            'fee_dp' => 'DP fee',
        ],
    ][$lang];

    $generatedAt = now()->translatedFormat('j F Y');
    $invoiceDate = $invoice->date?->translatedFormat('j F Y') ?? '-';
    $isPaid = $invoice->payment_status === 'paid';
    $currencyName = $resolveCurrency($invoice->currency);

    $items = [];
    $subtotal = 0;
    foreach ($feeLabels as $key => $label) {
        $amount = (float) ($invoice->{$key} ?? 0);
        if ($amount > 0) {
            $items[] = ['label' => $label, 'amount' => $amount];
            $subtotal += $amount;
        }
    }

    $total = (float) $invoice->total_price;
    $discount = max(0, $subtotal - $total);
@endphp
<!DOCTYPE html>
<html dir="{{ $lang === 'en' ? 'ltr' : 'rtl' }}" lang="{{ $lang }}">
<head>
    <meta charset="UTF-8">
    <title>{{ $T['invoice'] }} {{ $invoice->ref }}</title>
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
            font-size: 23pt;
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
        .section-body { padding: 4mm 4.5mm; }

        .shipment-table { width: 100%; }
        .shipment-table td {
            width: 33.33%;
            padding: 0 1.5mm 3mm 1.5mm;
            vertical-align: top;
        }
        .shipment-card {
            background: #f8fafc;
            border: 0.75pt solid #dbe4f0;
            border-radius: 4mm;
            padding: 3.5mm 4mm;
        }
        .shipment-label {
            color: #64748b;
            font-size: 8pt;
            letter-spacing: 0.8pt;
            text-transform: uppercase;
            margin-bottom: 1.5mm;
        }
        .shipment-value {
            color: #0f172a;
            font-size: 10.2pt;
            font-weight: bold;
            line-height: 1.4;
        }

        .items-meta {
            margin-top: 1.5mm;
            color: #64748b;
            font-size: 8.5pt;
        }
        .items {
            width: 100%;
            border-collapse: collapse;
        }
        .items thead th {
            background: #0f172a;
            color: #ffffff;
            padding: 3.2mm 4mm;
            font-size: 9pt;
            font-weight: bold;
            text-align: right;
        }
        .items thead th.num {
            width: 12mm;
            text-align: center;
        }
        .items thead th.qty {
            width: 18mm;
            text-align: center;
        }
        .items thead th.price,
        .items thead th.amount,
        .items tbody td.price,
        .items tbody td.amount {
            width: 32mm;
            text-align: left;
        }
        .items tbody td {
            padding: 3.5mm 4mm;
            border-bottom: 0.75pt solid #edf2f7;
            font-size: 9.8pt;
            vertical-align: middle;
        }
        .items tbody tr:nth-child(even) td { background: #f8fafc; }
        .items tbody td.num,
        .items tbody td.qty {
            text-align: center;
            color: #64748b;
            font-weight: 600;
        }
        .items tbody td.desc {
            color: #172033;
            font-weight: 600;
        }
        .items tbody td.price { color: #475569; }
        .items tbody td.amount {
            color: #0f172a;
            font-weight: bold;
        }
        .items .empty td {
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
                    <div class="eyebrow">{{ $T['invoice'] }}</div>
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
                    <div class="summary-label">{{ $T['issue_date'] }}</div>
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
                <td>{{ $T['issue_date'] }}: {{ $generatedAt }} · {{ $invoice->ref }}</td>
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
                    <div class="stat-label">{{ $T['status'] }}</div>
                    <div class="stat-value">{{ $isPaid ? $T['paid'] : $T['unpaid'] }}</div>
                    <div class="stat-note">{{ $T['summary_text'] }}</div>
                </div>
            </td>
            <td>
                <div class="stat">
                    <div class="stat-label">{{ $T['currency'] }}</div>
                    <div class="stat-value">{{ $currencyName }}</div>
                    <div class="stat-note">{{ $T['line_items'] }}: {{ count($items) }}</div>
                </div>
            </td>
            <td>
                <div class="stat" style="background: #eff6ff; border-color: #bfdbfe;">
                    <div class="stat-label">{{ $T['total_due'] }}</div>
                    <div class="stat-value">{{ number_format($total, 2) }}</div>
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
                        <div class="title">{{ $T['bill_to'] }}</div>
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

    @if($invoice->company_rep || $invoice->driver_name || $invoice->car_plate || $invoice->manifest_number || $invoice->product_type)
        <div class="section">
            <div class="section-head">
                <div class="section-title">{{ $T['shipment'] }}</div>
                <div class="section-subtitle">{{ $T['shipment_summary'] }}</div>
            </div>
            <div class="section-body">
                <table class="shipment-table">
                    <tr>
                        <td>
                            <div class="shipment-card">
                                <div class="shipment-label">{{ $T['company_rep'] }}</div>
                                <div class="shipment-value">{{ $invoice->company_rep ?? '-' }}</div>
                            </div>
                        </td>
                        <td>
                            <div class="shipment-card">
                                <div class="shipment-label">{{ $T['driver'] }}</div>
                                <div class="shipment-value">{{ $invoice->driver_name ?? '-' }}</div>
                            </div>
                        </td>
                        <td>
                            <div class="shipment-card">
                                <div class="shipment-label">{{ $T['plate'] }}</div>
                                <div class="shipment-value">{{ $invoice->car_plate ?? '-' }}</div>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <div class="shipment-card">
                                <div class="shipment-label">{{ $T['manifest'] }}</div>
                                <div class="shipment-value">{{ $invoice->manifest_number ?? '-' }}</div>
                            </div>
                        </td>
                        <td>
                            <div class="shipment-card">
                                <div class="shipment-label">{{ $T['product'] }}</div>
                                <div class="shipment-value">{{ $invoice->product_type ?? '-' }}</div>
                            </div>
                        </td>
                        <td>
                            <div class="shipment-card">
                                <div class="shipment-label">{{ $T['currency'] }}</div>
                                <div class="shipment-value">{{ $currencyName }}</div>
                            </div>
                        </td>
                    </tr>
                </table>
            </div>
        </div>
    @endif

    <div class="section">
        <div class="section-head">
            <div class="section-title">{{ $T['fees'] }}</div>
            <div class="items-meta">{{ $T['fees_summary'] }}</div>
        </div>
        <table class="items">
            <thead>
                <tr>
                    <th class="num">{{ $T['item_no'] }}</th>
                    <th>{{ $T['description'] }}</th>
                    <th class="qty">{{ $T['qty'] }}</th>
                    <th class="price">{{ $T['unit_price'] }}</th>
                    <th class="amount">{{ $T['amount'] }}</th>
                </tr>
            </thead>
            <tbody>
                @forelse($items as $index => $item)
                    <tr>
                        <td class="num">{{ $index + 1 }}</td>
                        <td class="desc">{{ $item['label'] }}</td>
                        <td class="qty">1</td>
                        <td class="price">{{ number_format($item['amount'], 2) }}</td>
                        <td class="amount">{{ number_format($item['amount'], 2) }}</td>
                    </tr>
                @empty
                    <tr class="empty">
                        <td colspan="5">{{ $T['no_fees'] }}</td>
                    </tr>
                @endforelse
            </tbody>
        </table>
    </div>

    <table class="bottom-grid">
        <tr>
            <td class="notes-cell">
                <div class="notes-card">
                    <div class="notes-title">{{ $T['notes'] }}</div>
                    <div class="notes-text">{{ $T['notes_text'] }}</div>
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
                            <td class="label">{{ $T['subtotal'] }}</td>
                            <td class="value">{{ number_format($subtotal, 2) }}</td>
                        </tr>
                        <tr>
                            <td class="label">{{ $T['discount'] }}</td>
                            <td class="value">{{ number_format($discount, 2) }}</td>
                        </tr>
                        <tr>
                            <td class="label">{{ $T['tax'] }}</td>
                            <td class="value">0.00</td>
                        </tr>
                        <tr class="grand">
                            <td>{{ $T['total_due'] }}</td>
                            <td class="value">
                                {{ number_format($total, 2) }}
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