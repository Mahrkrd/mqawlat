<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
    <meta charset="UTF-8">
    <style>
        * { font-family: 'DejaVu Sans', sans-serif; }
        body { direction: rtl; padding: 20px; font-size: 12px; }
        .header { text-align: center; margin-bottom: 20px; position: relative; }
        .header-bg { width: 100%; max-height: 150px; object-fit: cover; }
        .info-table { width: 100%; margin-bottom: 20px; border-collapse: collapse; }
        .info-table td { padding: 5px 10px; }
        .info-table .label { font-weight: bold; width: 150px; background: #f3f4f6; }
        .fees-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        .fees-table th, .fees-table td { border: 1px solid #d1d5db; padding: 8px 12px; text-align: right; }
        .fees-table th { background: #1f2937; color: white; }
        .fees-table .total { background: #f3f4f6; font-weight: bold; font-size: 14px; }
        .stamp { position: absolute; bottom: 20px; left: 20px; max-width: 150px; opacity: 0.8; }
        .footer { margin-top: 40px; display: flex; justify-content: space-between; }
        .signature-line { border-top: 1px solid #000; width: 200px; text-align: center; padding-top: 5px; margin-top: 60px; }
    </style>
</head>
<body>
    @if($client->report_header_bg)
        <div class="header">
            <img src="{{ storage_path('app/public/' . $client->report_header_bg) }}" class="header-bg" alt="Header">
        </div>
    @endif

    <h2 style="text-align: center;">فاتورة - {{ $invoice->ref }}</h2>

    <table class="info-table">
        <tr>
            <td class="label">العميل:</td>
            <td>{{ $invoice->customer?->name ?? '-' }}</td>
            <td class="label">التاريخ:</td>
            <td>{{ $invoice->date?->format('Y-m-d') ?? '-' }}</td>
        </tr>
        <tr>
            <td class="label">مندوب الشركة:</td>
            <td>{{ $invoice->company_rep ?? '-' }}</td>
            <td class="label">اسم السائق:</td>
            <td>{{ $invoice->driver_name ?? '-' }}</td>
        </tr>
        <tr>
            <td class="label">رقم السيارة:</td>
            <td>{{ $invoice->car_plate ?? '-' }}</td>
            <td class="label">رقم المانيفست:</td>
            <td>{{ $invoice->manifest_number ?? '-' }}</td>
        </tr>
        <tr>
            <td class="label">نوع المنتج:</td>
            <td>{{ $invoice->product_type ?? '-' }}</td>
            <td class="label">العملة:</td>
            <td>{{ $invoice->currency?->name ?? '-' }}</td>
        </tr>
    </table>

    <table class="fees-table">
        <thead>
            <tr>
                <th>#</th>
                <th>البيان</th>
                <th>المبلغ</th>
            </tr>
        </thead>
        <tbody>
            <tr><td>1</td><td>رسوم الجمارك</td><td>{{ number_format($invoice->fee_customs, 2) }}</td></tr>
            <tr><td>2</td><td>سعر التصدير</td><td>{{ number_format($invoice->fee_export_price, 2) }}</td></tr>
            <tr><td>3</td><td>رسوم البيان</td><td>{{ number_format($invoice->fee_declaration, 2) }}</td></tr>
            <tr><td>4</td><td>أجور العمال</td><td>{{ number_format($invoice->fee_worker, 2) }}</td></tr>
            <tr><td>5</td><td>SGS</td><td>{{ number_format($invoice->fee_sgs, 2) }}</td></tr>
            <tr><td>6</td><td>كلفة الكشف</td><td>{{ number_format($invoice->fee_discovery, 2) }}</td></tr>
            <tr><td>7</td><td>تغيير الاسم</td><td>{{ number_format($invoice->fee_name_change, 2) }}</td></tr>
            <tr><td>8</td><td>كشف تصريح</td><td>{{ number_format($invoice->fee_discovery_tasreha, 2) }}</td></tr>
            <tr><td>9</td><td>مصاريف أخرى</td><td>{{ number_format($invoice->fee_other, 2) }}</td></tr>
            <tr><td>10</td><td>غرامة جمركية</td><td>{{ number_format($invoice->fee_customs_penalty, 2) }}</td></tr>
            <tr><td>11</td><td>DP</td><td>{{ number_format($invoice->fee_dp, 2) }}</td></tr>
            <tr class="total">
                <td colspan="2">الإجمالي</td>
                <td>{{ number_format($invoice->total_price, 2) }} {{ $invoice->currency?->name }}</td>
            </tr>
        </tbody>
    </table>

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
