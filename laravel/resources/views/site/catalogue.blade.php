@extends('site.layout')
@section('content')
<main class="dlk-page">
    @include('site.breadcrumb',['crumbs'=>[['name'=>$heading]]])
    <h1 class="dlk-heading">{{ $heading }}</h1>
    <p class="mt-2 text-base text-mute">Factory-direct PPE, uniforms, footwear and bags. Request a quote for current pricing and availability.</p>
    <form method="get" class="mt-8 flex flex-wrap gap-3 border-y border-line py-4">
        @if(request()->is('search'))<input class="dlk-field" name="q" value="{{ request('q') }}" placeholder="Search products" aria-label="Search products">@endif
        <select name="category" class="border border-line px-3 py-2 text-sm" aria-label="Product category"><option value="">All categories</option>@foreach($categories as $category)<option value="{{ $category->slug }}" @selected(request('category')===$category->slug)>{{ $category->name }}</option>@endforeach</select>
        <select name="sort" class="border border-line px-3 py-2 text-sm" aria-label="Sort products"><option value="">Featured</option><option value="name-asc" @selected(request('sort')==='name-asc')>Name A–Z</option><option value="name-desc" @selected(request('sort')==='name-desc')>Name Z–A</option></select>
        <button class="dlk-button">Apply</button><span class="self-center text-sm text-mute">{{ $products->total() }} products</span>
    </form>
    <div class="mt-6 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
        @forelse($products as $product) @include('site.product-card') @empty <p class="text-sm text-mute">No products found. <a href="/shop" class="underline">Browse all products</a>.</p> @endforelse
    </div>
    <div class="dlk-pagination mt-8">{{ $products->links() }}</div>
</main>
@endsection
