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
            'bill_to' => 'Billed to',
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

    // Presentation helpers (no data): direction-aware alignment + letter-spacing.
    // IMPORTANT: never letter-space Arabic/Kurdish — it breaks cursive joining.
    $dir = $lang === 'en' ? 'ltr' : 'rtl';
    $startSide = $lang === 'en' ? 'left' : 'right';
    $endSide = $lang === 'en' ? 'right' : 'left';
    $ls = $lang === 'en' ? '1.3pt' : '0';
@endphp
<!DOCTYPE html>
<html dir="{{ $dir }}" lang="{{ $lang }}">
<head>
    <meta charset="UTF-8">
    <title>{{ $T['invoice'] }} {{ $invoice->ref }}</title>
    <style>
        /*
         | Invoice paper — clean editorial redesign.
         | White & airy, hairline dividers (no heavy boxes), one refined teal accent,
         | strong typographic hierarchy. Alignment + letter-spacing are direction-aware
         | so both LTR (English) and RTL (Arabic/Kurdish) read perfectly. Vazirmatn is
         | the only bundled Arabic-capable face, so hierarchy comes from weight & size.
        */
        @page { margin: 0; }
        body {
            margin: 0;
            color: #1e2128;
            font-family: vazirmatn, sans-serif;
            font-size: 10pt;
            line-height: 1.65;
            background: #ffffff;
        }
        table { border-collapse: collapse; }
        .tstart { text-align: {{ $startSide }}; }
        .tend { text-align: {{ $endSide }}; }

        /* ---- Repeating page header ------------------------------------------ */
        .ph { padding: 11mm 15mm 0 15mm; }
        .ph table { width: 100%; }
        .ph td { vertical-align: top; }
        .ph-logo img { max-height: 15mm; max-width: 46mm; margin-bottom: 2.5mm; }
        .brand { font-size: 18pt; font-weight: bold; color: #14171d; line-height: 1.15; }
        .brand-sub { color: #98a0ad; font-size: 8.6pt; line-height: 1.7; margin-top: 1.5mm; }
        .doc-label {
            color: #0f766e;
            font-size: 10pt;
            font-weight: bold;
            letter-spacing: {{ $ls }};
            text-transform: uppercase;
        }
        .doc-no { font-size: 16pt; font-weight: bold; color: #14171d; margin-top: 1mm; }
        .doc-date { color: #6b7280; font-size: 9pt; margin-top: 1.5mm; }
        .ph-rule { height: 1.6pt; background: #14171d; font-size: 0; line-height: 0; margin-top: 5mm; }

        /* ---- Body ----------------------------------------------------------- */
        .page { padding: 37mm 15mm 6mm 15mm; }

        .cols { width: 100%; }
        .cols > tr > td { vertical-align: top; }
        .gap { width: 8mm; }

        .eyebrow {
            color: #0f766e;
            font-size: 8pt;
            font-weight: bold;
            letter-spacing: {{ $ls }};
            text-transform: uppercase;
        }
        .cust-name { font-size: 13pt; font-weight: bold; color: #14171d; margin: 1.5mm 0 1mm 0; }
        .cust-line { color: #545b68; font-size: 9.2pt; line-height: 1.85; }

        .pill {
            display: inline-block;
            margin-top: 1.5mm;
            padding: 1.6mm 5mm;
            border-radius: 999px;
            font-size: 9pt;
            font-weight: bold;
        }
        .pill-paid { background: #e6f4ef; color: #0f766e; }
        .pill-unpaid { background: #fdeaea; color: #b5341f; }

        .snap { width: 100%; margin-top: 2.5mm; }
        .snap td { padding: 1.3mm 0; font-size: 9.4pt; vertical-align: top; }
        .snap .k { color: #98a0ad; }
        .snap .v { color: #14171d; font-weight: bold; }

        .rule { height: 0.75pt; background: #eceef2; font-size: 0; line-height: 0; margin: 6mm 0; }

        .block { margin-top: 5mm; }
        .block-head { margin-bottom: 3mm; }
        .block-title { font-size: 11.5pt; font-weight: bold; color: #14171d; }
        .block-sub { color: #98a0ad; font-size: 8.6pt; margin-top: 0.6mm; }

        /* Shipment: quiet hairline grid, no heavy boxes */
        .ship { width: 100%; }
        .ship td {
            width: 33.33%;
            padding: 3mm 4mm;
            vertical-align: top;
            border: 0.75pt solid #eceef2;
        }
        .ship .sl { color: #98a0ad; font-size: 7.8pt; letter-spacing: {{ $ls }}; text-transform: uppercase; }
        .ship .sv { color: #14171d; font-size: 10pt; font-weight: bold; margin-top: 1mm; }

        /* Fee items — clean, no dark fill */
        .items { width: 100%; }
        .items thead th {
            color: #98a0ad;
            font-size: 8pt;
            font-weight: bold;
            letter-spacing: {{ $ls }};
            text-transform: uppercase;
            padding: 0 4mm 2.5mm 4mm;
            border-bottom: 1.4pt solid #14171d;
            text-align: {{ $startSide }};
        }
        .items thead th.num { width: 10mm; text-align: center; }
        .items thead th.qty { width: 16mm; text-align: center; }
        .items thead th.price,
        .items thead th.amount { width: 28mm; text-align: {{ $endSide }}; }
        .items tbody td {
            padding: 2.5mm 4mm;
            border-bottom: 0.75pt solid #eceef2;
            font-size: 9.7pt;
            vertical-align: middle;
        }
        .items tbody td.num { text-align: center; color: #b0b6c0; font-weight: bold; width: 10mm; }
        .items tbody td.qty { text-align: center; color: #6b7280; width: 16mm; }
        .items tbody td.desc { color: #1e2128; font-weight: bold; }
        .items tbody td.price { text-align: {{ $endSide }}; color: #6b7280; width: 28mm; }
        .items tbody td.amount { text-align: {{ $endSide }}; color: #14171d; font-weight: bold; width: 28mm; }
        .items .empty td { text-align: center; color: #b0b6c0; padding: 9mm; font-style: italic; }

        /* Everything after the items table is kept together and, if it doesn't
           fit under the table, moves cleanly to the next page (div-level avoid is
           reliable in mPDF; table-level is not). */
        .tail { page-break-inside: avoid; }

        /* Notes + totals */
        .foot { width: 100%; margin-top: 5mm; }
        .foot td { vertical-align: top; }
        .foot .notes-cell { width: 52%; }
        .foot .totals-cell { width: 40%; }
        .notes-title {
            color: #98a0ad;
            font-size: 7.8pt;
            font-weight: bold;
            letter-spacing: {{ $ls }};
            text-transform: uppercase;
            margin-bottom: 2mm;
        }
        .notes-text { color: #545b68; font-size: 8.8pt; line-height: 1.9; }

        .totals { width: 100%; }
        .totals td { padding: 2.4mm 0; font-size: 9.7pt; }
        .totals .tl { color: #6b7280; }
        .totals .tv { text-align: {{ $endSide }}; font-weight: bold; color: #1e2128; }
        .totals .line td { border-bottom: 0.75pt solid #eceef2; }
        .totals .grand td {
            padding-top: 3.4mm;
            padding-bottom: 1mm;
            border-top: 1.6pt solid #14171d;
        }
        .totals .grand .tl { color: #14171d; font-size: 10.5pt; font-weight: bold; }
        .totals .grand .tv { color: #0f766e; font-size: 15pt; font-weight: bold; }
        .totals .cur { display: block; color: #98a0ad; font-size: 8pt; font-weight: normal; margin-top: 0.5mm; }

        /* Signatures + closing */
        .signs { width: 100%; margin-top: 10mm; }
        .signs td { width: 50%; vertical-align: bottom; }
        .sign-line {
            width: 56mm;
            margin: 0 auto;
            padding-top: 2mm;
            border-top: 0.75pt solid #c3c8d1;
            text-align: center;
            font-size: 9pt;
            color: #6b7280;
        }
        .stamp { text-align: center; }
        .stamp img { max-width: 30mm; max-height: 30mm; opacity: 0.9; }

        .closing { margin-top: 10mm; text-align: center; }
        .closing .dot {
            width: 4mm; height: 4mm;
            margin: 0 auto 3mm auto;
            background: #0f766e;
            border-radius: 999px;
            font-size: 0; line-height: 0;
        }
        .closing .word { color: #14171d; font-size: 10.5pt; font-weight: bold; }

        /* Footer */
        .pf {
            color: #a4abb6;
            font-size: 7.8pt;
            border-top: 0.75pt solid #eceef2;
            padding: 2.5mm 15mm 0 15mm;
        }
        .pf table { width: 100%; }
        .pf td { padding: 0; }
    </style>
</head>
<body>
<htmlpageheader name="page-head">
    <div class="ph">
        <table>
            <tr>
                <td class="tstart" style="width: 58%;">
                    @if($client->report_header_bg && file_exists(storage_path('app/public/' . $client->report_header_bg)))
                        <div class="ph-logo"><img src="{{ storage_path('app/public/' . $client->report_header_bg) }}" alt=""></div>
                    @endif
                    <div class="brand">{{ $client->name ?? 'Dilwar' }}</div>
                    <div class="brand-sub">
                        @if(!empty($client->phone)){{ $T['phone'] }}: {{ $client->phone }}@endif
                        @if(!empty($client->phone) && !empty($client->address)) &nbsp;·&nbsp; @endif
                        @if(!empty($client->address)){{ $client->address }}@endif
                    </div>
                </td>
                <td class="tend" style="width: 42%;">
                    <div class="doc-label">{{ $T['invoice'] }}</div>
                    <div class="doc-no">#{{ $invoice->ref }}</div>
                    <div class="doc-date">{{ $T['issue_date'] }}: {{ $invoiceDate }}</div>
                </td>
            </tr>
        </table>
        <div class="ph-rule"></div>
    </div>
</htmlpageheader>

<htmlpagefooter name="page-foot">
    <div class="pf">
        <table>
            <tr>
                <td class="tstart">{{ $client->name ?? 'Dilwar' }} · {{ $invoice->ref }}</td>
                <td class="tend">{{ $T['page'] }} {PAGENO} {{ $T['of'] }} {nbpg}</td>
            </tr>
        </table>
    </div>
</htmlpagefooter>

<sethtmlpageheader name="page-head" page="ALL" value="ON" show-this-page="1" />
<sethtmlpagefooter name="page-foot" page="ALL" value="ON" />

<div class="page">
    {{-- Billed to + snapshot --}}
    <table class="cols">
        <tr>
            <td style="width: 56%;">
                <div class="eyebrow">{{ $T['bill_to'] }}</div>
                <div class="cust-name">{{ $invoice->customer?->name ?? '-' }}</div>
                @if($invoice->customer?->phone)
                    <div class="cust-line">{{ $T['phone'] }}: {{ $invoice->customer->phone }}</div>
                @endif
                @if($invoice->customer?->address)
                    <div class="cust-line">{{ $T['address'] }}: {{ $invoice->customer->address }}</div>
                @endif
            </td>
            <td class="gap"></td>
            <td style="width: 40%;">
                <table class="snap">
                    <tr>
                        <td class="k">{{ $T['date'] }}</td>
                        <td class="v tend">{{ $invoiceDate }}</td>
                    </tr>
                    <tr>
                        <td class="k">{{ $T['currency'] }}</td>
                        <td class="v tend">{{ $currencyName }}</td>
                    </tr>
                    <tr>
                        <td class="k">{{ $T['status'] }}</td>
                        <td class="tend">
                            <span class="pill {{ $isPaid ? 'pill-paid' : 'pill-unpaid' }}">
                                {{ $isPaid ? $T['paid'] : $T['unpaid'] }}
                            </span>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>

    @if($invoice->company_rep || $invoice->driver_name || $invoice->car_plate || $invoice->manifest_number || $invoice->product_type)
        <div class="block">
            <div class="block-head">
                <div class="block-title">{{ $T['shipment'] }}</div>
                <div class="block-sub">{{ $T['shipment_summary'] }}</div>
            </div>
            <table class="ship">
                <tr>
                    <td>
                        <div class="sl">{{ $T['company_rep'] }}</div>
                        <div class="sv">{{ $invoice->company_rep ?? '-' }}</div>
                    </td>
                    <td>
                        <div class="sl">{{ $T['driver'] }}</div>
                        <div class="sv">{{ $invoice->driver_name ?? '-' }}</div>
                    </td>
                    <td>
                        <div class="sl">{{ $T['plate'] }}</div>
                        <div class="sv">{{ $invoice->car_plate ?? '-' }}</div>
                    </td>
                </tr>
                <tr>
                    <td>
                        <div class="sl">{{ $T['manifest'] }}</div>
                        <div class="sv">{{ $invoice->manifest_number ?? '-' }}</div>
                    </td>
                    <td>
                        <div class="sl">{{ $T['product'] }}</div>
                        <div class="sv">{{ $invoice->product_type ?? '-' }}</div>
                    </td>
                    <td>
                        <div class="sl">{{ $T['currency'] }}</div>
                        <div class="sv">{{ $currencyName }}</div>
                    </td>
                </tr>
            </table>
        </div>
    @endif

    <div class="block">
        <div class="block-head">
            <div class="block-title">{{ $T['fees'] }}</div>
            <div class="block-sub">{{ $T['fees_summary'] }} &nbsp;·&nbsp; {{ $T['line_items'] }}: {{ count($items) }}</div>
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

    <div class="tail">
    <table class="foot">
        <tr>
            <td class="notes-cell">
                <div class="notes-title">{{ $T['notes'] }}</div>
                <div class="notes-text">{{ $T['notes_text'] }}</div>
            </td>
            <td class="gap"></td>
            <td class="totals-cell">
                <table class="totals">
                    <tr class="line">
                        <td class="tl">{{ $T['subtotal'] }}</td>
                        <td class="tv">{{ number_format($subtotal, 2) }}</td>
                    </tr>
                    <tr class="line">
                        <td class="tl">{{ $T['discount'] }}</td>
                        <td class="tv">{{ number_format($discount, 2) }}</td>
                    </tr>
                    <tr class="line">
                        <td class="tl">{{ $T['tax'] }}</td>
                        <td class="tv">0.00</td>
                    </tr>
                    <tr class="grand">
                        <td class="tl">{{ $T['total_due'] }}</td>
                        <td class="tv">
                            {{ number_format($total, 2) }}
                            <span class="cur">{{ $currencyName }}</span>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>

    <table class="signs">
        <tr>
            <td>
                <div class="sign-line">{{ $T['signature'] }}</div>
            </td>
            <td class="stamp">
                @if($client->report_stamp && file_exists(storage_path('app/public/' . $client->report_stamp)))
                    <img src="{{ storage_path('app/public/' . $client->report_stamp) }}" alt="">
                @else
                    <div class="sign-line">{{ $T['auth_sig'] }}</div>
                @endif
            </td>
        </tr>
    </table>

    <div class="closing">
        <div class="dot"></div>
        <div class="word">{{ $T['thank_you'] }}</div>
    </div>
    </div>{{-- /.tail --}}
</div>
</body>
</html>
