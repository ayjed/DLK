@extends('admin.layout')
@section('title','Products')
@section('content')
<div class="toolbar"><div><h1>Products</h1><p>Maintain factory products, photos, categories and publication status.</p></div><a class="btn" href="{{ route('admin.products.create') }}">Add product</a></div>
<div class="panel"><form method="get" class="toolbar"><label>Search products<input name="q" value="{{ request('q') }}"></label><button>Search</button></form><div class="table-wrap"><table><thead><tr><th>Photo</th><th>Product</th><th>Category</th><th>Status</th><th></th></tr></thead><tbody>@forelse($products as $product)<tr><td>@if($product->images)<img src="{{ $product->images[0] }}" alt="">@endif</td><td><strong>{{ $product->name }}</strong><br>{{ $product->slug }}</td><td>{{ $product->categories->pluck('name')->join(', ') }}</td><td><span class="badge">{{ $product->published?'Published':'Archived / draft' }}</span></td><td><a href="{{ route('admin.products.edit',$product) }}">Edit</a></td></tr>@empty<tr><td colspan="5">No products found.</td></tr>@endforelse</tbody></table></div><div class="pagination">{{ $products->links() }}</div></div>
@endsection
