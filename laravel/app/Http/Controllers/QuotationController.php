<?php

namespace App\Http\Controllers;

use App\Models\Enquiry;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class QuotationController extends Controller
{
    public function show(Enquiry $enquiry)
    {
        $enquiry->load(['assignee', 'notes' => fn ($query) => $query->latest('id')->with('author'), 'quotations' => fn ($query) => $query->latest('id')->with('responder')]);
        $staff = User::where('is_admin', true)->orderBy('name')->get(['id', 'name', 'email']);

        return view('admin.enquiry', compact('enquiry', 'staff'));
    }

    public function assign(Request $request, Enquiry $enquiry)
    {
        $data = $request->validate([
            'assigned_to' => ['nullable', 'integer', Rule::exists('users', 'id')->where('is_admin', true)],
        ]);
        $enquiry->assigned_to = $data['assigned_to'] ?? null;
        $enquiry->save();

        return back()->with('status', 'Assignment saved.');
    }

    public function note(Request $request, Enquiry $enquiry)
    {
        $data = $request->validate(['body' => 'required|string|max:3000']);
        $enquiry->notes()->create(['user_id' => $request->user()->id, 'body' => $data['body']]);

        return back()->with('status', 'Internal note added.');
    }

    public function edit(Enquiry $enquiry, ?int $quotation = null)
    {
        abort_unless($enquiry->kind === 'quote', 404);
        $quote = $quotation ? $enquiry->quotations()->findOrFail($quotation) : null;
        $items = $quote?->items ?? array_map(fn ($item) => [
            'description' => $item['name'], 'quantity' => $item['quantity'], 'unit_price' => '',
        ], $enquiry->items ?? []);

        return view('admin.quotation', compact('enquiry', 'quote', 'items'));
    }

    public function save(Request $request, Enquiry $enquiry, ?int $quotation = null)
    {
        abort_unless($enquiry->kind === 'quote', 404);
        $data = $request->validate([
            'items' => 'required|array|min:1|max:100',
            'items.*' => 'required|array:description,quantity,unit_price',
            'items.*.description' => 'required|string|max:255',
            'items.*.quantity' => 'required|integer|min:1|max:99999',
            'items.*.unit_price' => ['required', 'regex:/^\d{1,8}(?:\.\d{1,2})?$/D'],
            'valid_until' => 'required|date_format:Y-m-d|after_or_equal:today',
            'terms' => 'nullable|string|max:3000',
        ]);

        $items = array_map(function ($item) {
            [$whole, $fraction] = array_pad(explode('.', (string) $item['unit_price'], 2), 2, '');
            $minor = (int) $whole * 100 + (int) str_pad($fraction, 2, '0');
            $quantity = (int) $item['quantity'];

            return [
                'description' => $item['description'],
                'quantity' => $quantity,
                'unit_price' => intdiv($minor, 100).'.'.str_pad((string) ($minor % 100), 2, '0', STR_PAD_LEFT),
                'unit_minor' => $minor,
                'line_minor' => $minor * $quantity,
            ];
        }, array_values($data['items']));

        $fields = [
            'items' => $items,
            'total_minor' => array_sum(array_column($items, 'line_minor')),
            'valid_until' => $data['valid_until'],
            'terms' => $data['terms'] ?? null,
        ];
        DB::transaction(function () use ($enquiry, $quotation, $request, $fields) {
            if ($quotation) {
                $quote = $enquiry->quotations()->lockForUpdate()->findOrFail($quotation);
                abort_unless($quote->status === 'draft', 409, 'Only draft quotations can be edited.');
                $quote->update($fields);

                return;
            }
            $enquiry->quotations()->create($fields + [
                'reference' => 'QT-'.Str::upper(Str::random(12)),
                'created_by' => $request->user()->id,
            ]);
        });

        return redirect()->route('admin.enquiries.show', $enquiry)->with('status', 'Quotation draft saved.');
    }

    public function send(Enquiry $enquiry, int $quotation)
    {
        $quote = $enquiry->quotations()->findOrFail($quotation);
        if (config('mail.default') !== 'smtp') {
            return back()->withErrors(['send' => 'Configure SMTP before sending a quotation.']);
        }
        if ($quote->valid_until->lt(today())) {
            return back()->withErrors(['send' => 'The quotation has expired. Prepare a new draft with an updated validity date.']);
        }

        $claimed = $enquiry->quotations()->whereKey($quote->id)
            ->where('status', 'draft')->whereDate('valid_until', '>=', today())
            ->update(['status' => 'sending']);
        if (! $claimed) {
            return back()->withErrors(['send' => 'This quotation is no longer available to send.']);
        }

        // Reload the saved prices after reserving the draft so concurrent edits cannot change the email snapshot.
        $quote->refresh();
        try {
            $sent = Mail::send('emails.quotation', ['quote' => $quote, 'enquiry' => $enquiry], function ($message) use ($enquiry, $quote) {
                $message->to($enquiry->email)
                    ->replyTo(config('dlk.email'))
                    ->subject('DLK quotation '.$quote->reference);
            });
            if (! $sent) {
                throw new \RuntimeException('The mail transport did not accept the quote.');
            }
        } catch (\Throwable $exception) {
            $quote->update(['status' => 'delivery_unconfirmed']);
            Log::warning('Quotation delivery could not be confirmed.', ['quotation_id' => $quote->id, 'error_type' => $exception::class]);

            return back()->withErrors(['send' => 'Email delivery could not be confirmed. Check your mail records before preparing a replacement.']);
        }
        $quote->update(['status' => 'sent', 'sent_at' => now()]);

        return back()->with('status', 'The mail service accepted the quotation.');
    }

    public function response(Request $request, Enquiry $enquiry, int $quotation)
    {
        $data = $request->validate([
            'response' => 'required|in:accepted,declined,revision_requested',
            'response_note' => 'required|string|max:3000',
        ]);
        DB::transaction(function () use ($request, $enquiry, $quotation, $data) {
            $quote = $enquiry->quotations()->lockForUpdate()->findOrFail($quotation);
            abort_unless(in_array($quote->status, ['sent', 'delivery_unconfirmed'], true), 409, 'A response has already been recorded or the quotation has not been sent.');
            $quote->update([
                'status' => $data['response'],
                'response_note' => $data['response_note'],
                'responded_at' => now(),
                'responded_by' => $request->user()->id,
            ]);
        });

        return back()->with('status', 'Customer response recorded.');
    }
}
