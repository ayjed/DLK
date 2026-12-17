@extends('admin.layout')
@section('title', $enquiry->reference)
@section('content')
<a href="{{ route('admin.enquiries') }}">← Enquiries</a>
<h1>{{ $enquiry->reference }}</h1>
<div class="panel">
    <h2>{{ $enquiry->name }}</h2>
    <p>{{ ucfirst($enquiry->kind) }} · {{ $enquiry->created_at->format('j F Y, H:i') }} · {{ ucfirst(str_replace('_', ' ', $enquiry->status)) }}</p>
    <a href="mailto:{{ $enquiry->email }}">{{ $enquiry->email }}</a>
    @if($enquiry->phone)<p>{{ $enquiry->phone }}</p>@endif
    <pre>{{ $enquiry->message }}</pre>
    <form method="post" action="{{ route('admin.enquiries.assign', $enquiry) }}">
        @csrf @method('PATCH')
        <label>Assigned to<select name="assigned_to">
            <option value="">Unassigned</option>
            @foreach($staff as $user)
                <option value="{{ $user->id }}" @selected((string) old('assigned_to', $enquiry->assigned_to) === (string) $user->id)>{{ $user->name }} ({{ $user->email }})</option>
            @endforeach
        </select></label>
        <button>Save assignment</button>
    </form>
</div>
@if($enquiry->kind === 'quote')
    <section class="panel" aria-labelledby="quotation-heading">
        <div class="toolbar"><h2 id="quotation-heading">Quotations</h2><a class="btn" href="{{ route('admin.enquiries.quotations.create', $enquiry) }}">Prepare quote</a></div>
        <div class="table-wrap"><table>
            <thead><tr><th>Reference</th><th>Total</th><th>Valid through</th><th>Status</th></tr></thead>
            <tbody>
                @forelse($enquiry->quotations as $quote)
                    <tr>
                        <td><a href="{{ route('admin.enquiries.quotations.show', [$enquiry, $quote]) }}">{{ $quote->reference }}</a></td>
                        <td>{{ \App\Models\Quotation::money($quote->total_minor) }}</td>
                        <td>{{ $quote->valid_until->format('j F Y') }}</td>
                        <td>{{ ucfirst(str_replace('_', ' ', $quote->status)) }}</td>
                    </tr>
                @empty
                    <tr><td colspan="4">No quotations yet.</td></tr>
                @endforelse
            </tbody>
        </table></div>
    </section>
@endif
<section class="panel" aria-labelledby="notes-heading">
    <h2 id="notes-heading">Internal notes</h2>
    <form method="post" action="{{ route('admin.enquiries.notes', $enquiry) }}">
        @csrf
        <label>Note for staff<textarea name="body" required maxlength="3000">{{ old('body') }}</textarea></label>
        <button>Add note</button>
    </form>
    @forelse($enquiry->notes as $note)
        <article class="panel"><strong>{{ $note->author?->name ?? 'Former staff member' }}</strong> · <time datetime="{{ $note->created_at->toIso8601String() }}">{{ $note->created_at->format('j F Y, H:i') }}</time><pre>{{ $note->body }}</pre></article>
    @empty
        <p>No internal notes yet.</p>
    @endforelse
</section>
@endsection
