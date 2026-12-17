{!! '<'.'?xml version="1.0" encoding="UTF-8"?>' !!}
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
    @foreach($paths as $path)
        <url><loc>{{ config('dlk.site_url').$path }}</loc></url>
    @endforeach
    @foreach($products as $product)
        <url>
            <loc>{{ config('dlk.site_url').'/product/'.$product->slug }}</loc>
            @foreach($product->images as $image)
                <image:image><image:loc>{{ config('dlk.site_url').$image }}</image:loc></image:image>
            @endforeach
        </url>
    @endforeach
</urlset>
