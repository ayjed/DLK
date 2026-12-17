<article class="group relative flex flex-col">
    <a href="/product/{{ $product->slug }}" class="block focus-visible:outline-2 focus-visible:outline-brand">
        <div class="aspect-square w-full border border-line bg-fog p-4 transition-colors duration-150 group-hover:border-ink">
            <div class="relative h-full w-full overflow-hidden bg-paper"><img loading="lazy" decoding="async" class="absolute inset-0 h-full w-full object-contain" src="{{ $product->images[0] ?? '/images/factory-floor.webp' }}" alt="{{ $product->name }}"></div>
        </div>
        <p class="mt-3 text-[10px] font-medium uppercase tracking-[0.1em] text-mute">{{ $product->categories->first()?->name ?? 'Product' }}</p>
        <h3 class="mt-1 text-[14px] font-semibold leading-snug text-ink group-hover:underline md:text-[15px]">{{ $product->name }}</h3>
    </a>
    <div class="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" data-add-product="{{ $product->slug }}" data-product-name="{{ $product->name }}" class="min-h-11 border border-ink px-3 text-xs font-semibold hover:bg-ink hover:text-paper" aria-label="Add {{ $product->name }} to cart">Add to cart</button>
        <a href="/bulk-custom?product={{ $product->slug }}" class="text-xs text-mute underline underline-offset-4">Request a quote</a>
        <span class="basis-full text-xs text-mute" data-cart-count="{{ $product->slug }}" aria-live="polite">Price on request</span>
    </div>
</article>
