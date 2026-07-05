<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreInvoiceRequest;
use App\Models\Invoice;
use App\Models\Customer;
use App\Models\Client;
use App\Models\Currency;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Mpdf\Mpdf;
use Mpdf\Config\ConfigVariables;
use Mpdf\Config\FontVariables;

class InvoiceController extends Controller
{
    private function generateRef(string $prefix, string $table): string
    {
        $count = DB::table($table)->where('client_id', Auth::user()->client_id)->count() + 1;
        return $prefix . '-' . str_pad($count, 5, '0', STR_PAD_LEFT);
    }

    public function index(Request $request)
    {
        $clientId = Auth::user()->client_id;

        $invoices = Invoice::where('client_id', $clientId)
            ->with(['customer', 'currency'])
            ->when($request->search, function ($q, $s) {
                $q->where(function ($q) use ($s) {
                    $q->where('ref', 'like', "%{$s}%")
                        ->orWhereHas('customer', fn($q) => $q->where('name', 'like', "%{$s}%"));
                });
            })
            ->when($request->status, fn($q, $s) => $q->where('payment_status', $s))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('invoices/index', [
            'invoices' => $invoices,
            'filters' => $request->only('search', 'status'),
        ]);
    }

    public function create()
    {
        $clientId = Auth::user()->client_id;
        return Inertia::render('invoices/create', [
            'customers' => Customer::where('client_id', $clientId)->select('id', 'name')->get(),
            'currencies' => Currency::where('client_id', $clientId)->get(),
        ]);
    }

    public function store(StoreInvoiceRequest $request)
    {
        $data = $request->validated();
        $data['client_id'] = Auth::user()->client_id;
        $data['ref'] = $this->generateRef('INV', 'invoices');

        Invoice::create($data);

        return redirect()->route('invoices.index')->with('success', 'flash.invoiceCreated');
    }

    public function show(Invoice $invoice)
    {
        abort_unless($invoice->client_id === Auth::user()->client_id, 403);
        $invoice->load(['customer', 'currency', 'transactions.transactionType', 'transactions.currency']);

        return Inertia::render('invoices/show', [
            'invoice' => $invoice,
        ]);
    }

    public function edit(Invoice $invoice)
    {
        abort_unless($invoice->client_id === Auth::user()->client_id, 403);
        $clientId = Auth::user()->client_id;

        return Inertia::render('invoices/edit', [
            'invoice' => $invoice->load('customer', 'currency'),
            'customers' => Customer::where('client_id', $clientId)->select('id', 'name')->get(),
            'currencies' => Currency::where('client_id', $clientId)->get(),
        ]);
    }

    public function update(StoreInvoiceRequest $request, Invoice $invoice)
    {
        abort_unless($invoice->client_id === Auth::user()->client_id, 403);

        $data = $request->validated();
        $invoice->update($data);

        return redirect()->route('invoices.index')->with('success', 'flash.invoiceUpdated');
    }

    public function destroy(Invoice $invoice)
    {
        abort_unless($invoice->client_id === Auth::user()->client_id, 403);
        $invoice->delete();
        return redirect()->route('invoices.index')->with('success', 'flash.invoiceDeleted');
    }

    private function buildMpdf(): Mpdf
    {
        $defaultConfig = (new ConfigVariables())->getDefaults();
        $defaultFontConfig = (new FontVariables())->getDefaults();

        return new Mpdf([
            'mode' => 'utf-8',
            'format' => 'A4',
            'directionality' => 'rtl',
            'default_font' => 'vazirmatn',
            'default_font_size' => 11,
            'margin_left' => 0,
            'margin_right' => 0,
            'margin_top' => 0,
            'margin_bottom' => 18,
            'fontDir' => array_merge($defaultConfig['fontDir'], [storage_path('fonts')]),
            'fontdata' => $defaultFontConfig['fontdata'] + [
                'vazirmatn' => [
                    'R' => 'Vazirmatn-Regular.ttf',
                    'B' => 'Vazirmatn-Bold.ttf',
                    'useOTL' => 0xFF,
                    'useKashida' => 75,
                ],
            ],
            'tempDir' => storage_path('app/mpdf'),
        ]);
    }

    public function print(Request $request, Invoice $invoice)
    {
        abort_unless($invoice->client_id === Auth::user()->client_id, 403);
        $invoice->load('customer', 'currency');
        $client = Client::find(Auth::user()->client_id);
        $lang = in_array($request->query('lang'), ['ar', 'ckb', 'en'], true)
            ? $request->query('lang')
            : 'ar';

        $html = view('pdf.invoice', compact('invoice', 'client', 'lang'))->render();
        $mpdf = $this->buildMpdf();
        $mpdf->WriteHTML($html);

        return response($mpdf->Output("invoice-{$invoice->ref}.pdf", 'I'), 200, [
            'Content-Type' => 'application/pdf',
        ]);
    }

    public function transactionPrint(Request $request, Invoice $invoice)
    {
        abort_unless($invoice->client_id === Auth::user()->client_id, 403);
        $invoice->load(['customer', 'currency', 'transactions.transactionType', 'transactions.currency']);
        $client = Client::find(Auth::user()->client_id);
        $lang = in_array($request->query('lang'), ['ar', 'ckb', 'en'], true)
            ? $request->query('lang')
            : 'ar';

        $html = view('pdf.transaction', compact('invoice', 'client', 'lang'))->render();
        $mpdf = $this->buildMpdf();
        $mpdf->WriteHTML($html);

        return response($mpdf->Output("transaction-{$invoice->ref}.pdf", 'I'), 200, [
            'Content-Type' => 'application/pdf',
        ]);
    }
}
