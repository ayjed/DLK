@extends('admin.layout')
@section('title', $quote?->reference ?? 'Prepare quote')
@section('content')
<a href="{{ route('admin.enquiries.show', $enquiry) }}">← {{ $enquiry->reference }}</a>
<h1>{{ $quote?->reference ?? 'Prepare quote' }}</h1>
<p>Customer: {{ $enquiry->name }} · {{ $enquiry->email }}</p>

@if(!$quote || $quote->status === 'draft')
    <form class="panel" method="post" action="{{ $quote ? route('admin.enquiries.quotations.update', [$enquiry, $quote]) : route('admin.enquiries.quotations.store', $enquiry) }}">
        @csrf
        @if($quote) @method('PUT') @endif
        <h2>Line items (NGN)</h2>
        @php($rows = old('items', $items ?: [['description' => '', 'quantity' => 1, 'unit_price' => '']]))
        <div id="quote-lines">
            @foreach($rows as $index => $item)
                @include('admin.quotation-line', ['index' => $index, 'item' => $item])
            @endforeach
        </div>
        <template id="quote-line-template">
            @include('admin.quotation-line', ['index' => 'INDEX', 'item' => ['description' => '', 'quantity' => 1, 'unit_price' => '']])
        </template>
        <button type="button" id="quote-add-line" class="btn secondary">Add line item</button>
        <label>Valid through<input required name="valid_until" type="date" value="{{ old('valid_until', $quote?->valid_until->toDateString() ?? today()->addDays(14)->toDateString()) }}"></label>
        <label>Customer-facing terms<textarea name="terms" maxlength="3000" placeholder="Delivery, tax and payment terms">{{ old('terms', $quote?->terms) }}</textarea></label>
        <button>Save draft</button>
    </form>
    <script defer src="/assets/admin-quotation.js"></script>
@endif

@if($quote)
    <section class="panel">
        <h2>Saved quotation</h2>
        <p>{{ ucfirst(str_replace('_', ' ', $quote->status)) }} · Valid through {{ $quote->valid_until->format('j F Y') }}</p>
        <div class="table-wrap"><table>
            <thead><tr><th>Item</th><th>Quantity</th><th>Unit price</th><th>Line total</th></tr></thead>
            <tbody>
                @foreach($quote->items as $item)
                    <tr><td>{{ $item['description'] }}</td><td>{{ $item['quantity'] }}</td><td>{{ \App\Models\Quotation::money($item['unit_minor']) }}</td><td>{{ \App\Models\Quotation::money($item['line_minor']) }}</td></tr>
                @endforeach
            </tbody>
        </table></div>
        <p><strong>Total {{ \App\Models\Quotation::money($quote->total_minor) }}</strong></p>
        @if($quote->terms)<pre>{{ $quote->terms }}</pre>@endif
        @if($quote->sent_at)<p>Email accepted by the mail service on {{ $quote->sent_at->format('j F Y, H:i') }}.</p>@endif
        @if($quote->status === 'draft')
            <form method="post" action="{{ route('admin.enquiries.quotations.send', [$enquiry, $quote]) }}">
                @csrf
                <p>Save any edits before sending. This emails the saved quotation to {{ $enquiry->email }}.</p>
                <button>Email saved quotation</button>
            </form>
        @elseif(in_array($quote->status, ['delivery_unconfirmed', 'sending'], true))
            <p>Delivery is unconfirmed. Check the mail records before sending a replacement.</p>
        @endif
    </section>
    @if(in_array($quote->status, ['sent', 'delivery_unconfirmed'], true))
        <form class="panel" method="post" action="{{ route('admin.enquiries.quotations.response', [$enquiry, $quote]) }}">
            @csrf
            <h2>Record customer response</h2>
            <p>Use the response received by email, phone or WhatsApp.</p>
            <label>Outcome<select name="response" required>
                <option value="">Select outcome</option>
                @foreach(['accepted' => 'Accepted', 'declined' => 'Declined', 'revision_requested' => 'Revision requested'] as $value => $label)
                    <option value="{{ $value }}" @selected(old('response') === $value)>{{ $label }}</option>
                @endforeach
            </select></label>
            <label>Response details<textarea name="response_note" required maxlength="3000">{{ old('response_note') }}</textarea></label>
            <button>Save response</button>
        </form>
    @elseif($quote->responded_at)
        <section class="panel"><h2>Recorded response</h2><p>{{ ucfirst(str_replace('_', ' ', $quote->status)) }} · {{ $quote->responded_at->format('j F Y, H:i') }} · {{ $quote->responder?->name ?? 'Former staff member' }}</p><pre>{{ $quote->response_note }}</pre></section>
    @endif
@endif
@endsection
