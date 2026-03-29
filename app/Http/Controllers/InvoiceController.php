<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreInvoiceRequest;
use App\Models\Invoice;
use App\Models\Customer;
use App\Models\Client;
use App\Models\Currency;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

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
            'currencies' => Currency::all(),
        ]);
    }

    public function store(StoreInvoiceRequest $request)
    {
        $data = $request->validated();
        $data['client_id'] = Auth::user()->client_id;
        $data['ref'] = $this->generateRef('INV', 'invoices');

        Invoice::create($data);

        return redirect()->route('invoices.index')->with('success', 'تم إنشاء الفاتورة بنجاح');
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
            'currencies' => Currency::all(),
        ]);
    }

    public function update(StoreInvoiceRequest $request, Invoice $invoice)
    {
        abort_unless($invoice->client_id === Auth::user()->client_id, 403);

        $data = $request->validated();
        $invoice->update($data);

        return redirect()->route('invoices.index')->with('success', 'تم تحديث الفاتورة بنجاح');
    }

    public function destroy(Invoice $invoice)
    {
        abort_unless($invoice->client_id === Auth::user()->client_id, 403);
        $invoice->delete();
        return redirect()->route('invoices.index')->with('success', 'تم حذف الفاتورة بنجاح');
    }

    public function print(Invoice $invoice)
    {
        abort_unless($invoice->client_id === Auth::user()->client_id, 403);
        $invoice->load('customer', 'currency');
        $client = Client::find(Auth::user()->client_id);

        $pdf = Pdf::loadView('pdf.invoice', compact('invoice', 'client'));
        $pdf->setPaper('a4', 'portrait');

        return $pdf->stream("invoice-{$invoice->ref}.pdf");
    }

    public function transactionPrint(Invoice $invoice)
    {
        abort_unless($invoice->client_id === Auth::user()->client_id, 403);
        $invoice->load(['customer', 'currency', 'transactions.transactionType', 'transactions.currency']);
        $client = Client::find(Auth::user()->client_id);

        $pdf = Pdf::loadView('pdf.transaction', compact('invoice', 'client'));
        $pdf->setPaper('a4', 'portrait');

        return $pdf->stream("transaction-{$invoice->ref}.pdf");
    }
}
