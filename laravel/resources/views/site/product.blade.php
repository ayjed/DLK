@extends('site.layout')
@section('content')
<main class="dlk-page">
    @include('site.breadcrumb',['crumbs'=>array_values(array_filter([['name'=>'Shop','path'=>'/shop'],$category?['name'=>$category->name,'path'=>'/product-category/'.$category->path()]:null,['name'=>$product->name]]))])
    <div class="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
            <div class="aspect-square w-full border border-line bg-fog p-6"><img class="h-full w-full object-contain" src="{{ $product->images[0] ?? '/images/factory-floor.webp' }}" alt="{{ $product->name }}"></div>
            @if(count($product->images)>1)<div class="mt-3 grid grid-cols-4 gap-3">@foreach(array_slice($product->images,1) as $photo)<a href="{{ $photo }}"><img class="aspect-square w-full object-contain border border-line" src="{{ $photo }}" alt="{{ $product->name }}"></a>@endforeach</div>@endif
        </div>
        <div>
            @if($category)<a href="/product-category/{{ $category->path() }}" class="text-xs font-semibold uppercase tracking-[0.12em] text-mute">{{ $category->name }}</a>@endif
            <h1 class="dlk-heading mt-2">{{ $product->name }}</h1>
            @if($product->summary)<p class="mt-3 text-sm leading-relaxed text-mute">{{ $product->summary }}</p>@endif
            @if($product->regulatory)<p class="mt-3 inline-block border border-line bg-fog px-3 py-2 text-xs">{{ $product->regulatory }}</p>@endif
            <div class="mt-6 border-y border-line py-5"><p class="text-sm">Contact DLK for pricing and availability.</p><div class="mt-5 flex flex-wrap gap-3"><a href="/bulk-custom?product={{ $product->slug }}" class="dlk-button">Request a quote</a><button type="button" class="dlk-button dlk-outline" data-add-product="{{ $product->slug }}" data-product-name="{{ $product->name }}">Add to cart</button><a href="/cart" class="dlk-button dlk-outline">View cart</a></div><p class="mt-2 text-xs text-mute" data-cart-count="{{ $product->slug }}" aria-live="polite">Price on request</p></div>
            @if($product->details)<h2 class="mt-6 text-xs font-semibold uppercase">Specifications &amp; details</h2><ul class="mt-3 list-disc space-y-2 pl-5 text-sm">@foreach($product->details as $detail)<li>{{ $detail }}</li>@endforeach</ul>@else<p class="mt-6 text-sm text-mute">Contact our factory team in Lugbe, Abuja for sizing and bulk quantities.</p>@endif
        </div>
    </div>
    <section class="mt-12 border-t border-line pt-8"><h2 class="font-display text-xl font-bold uppercase">Related products</h2><div class="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">@foreach($related as $product)@include('site.product-card')@endforeach</div></section>
</main>
@endsection
