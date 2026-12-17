@extends('admin.layout')
@section('title','Overview')
@section('content')
<h1>Overview</h1><p>Manage the DLK website and customer requests.</p>
<div class="cards">@foreach(['Products'=>$products,'Categories'=>$categories,'Blog articles'=>$posts,'New enquiries'=>$enquiries] as $label=>$count)<div class="stat">{{ $label }}<strong>{{ $count }}</strong></div>@endforeach</div>
<div class="panel"><div class="toolbar"><h2>Recent enquiries</h2><a href="{{ route('admin.enquiries') }}">View all</a></div><div class="table-wrap"><table><thead><tr><th>Reference</th><th>Customer</th><th>Type</th><th>Status</th></tr></thead><tbody>@forelse($recent as $item)<tr><td>{{ $item->reference }}</td><td>{{ $item->name }}</td><td>{{ $item->kind }}</td><td>{{ $item->status }}</td></tr>@empty<tr><td colspan="4">No enquiries yet.</td></tr>@endforelse</tbody></table></div></div>
@endsection
