<p>Hello {{ $enquiry->name }},</p>
<p>Here is DLK’s quotation <strong>{{ $quote->reference }}</strong> for enquiry {{ $enquiry->reference }}. It is valid through {{ $quote->valid_until->format('j F Y') }}.</p>
<table cellpadding="8" border="1" style="border-collapse:collapse">
    <thead><tr><th scope="col">Item</th><th scope="col">Quantity</th><th scope="col">Unit price</th><th scope="col">Line total</th></tr></thead>
    <tbody>
        @foreach($quote->items as $item)
            <tr><td>{{ $item['description'] }}</td><td>{{ $item['quantity'] }}</td><td>{{ \App\Models\Quotation::money($item['unit_minor']) }}</td><td>{{ \App\Models\Quotation::money($item['line_minor']) }}</td></tr>
        @endforeach
    </tbody>
</table>
<p><strong>Total: {{ \App\Models\Quotation::money($quote->total_minor) }}</strong></p>
@if($quote->terms)<p>{!! nl2br(e($quote->terms)) !!}</p>@endif
<p>Please reply to this email with your decision or any changes you need and include quote reference {{ $quote->reference }}.</p>
<p>DLK Clothing Signatures Limited</p>
