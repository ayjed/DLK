<!doctype html>
<html lang="en-NG" class="h-full antialiased">
<head>
    <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    @php
        $title = $title ?? 'DLK Clothing Signatures Limited';
        $description = $description ?? 'Garment, PPE, shoe and outsole manufacturing in Lugbe, Abuja.';
        $canonical = config('dlk.site_url').request()->getPathInfo();
        $image = config('dlk.site_url').($image ?? '/images/factory-floor.webp');
        $indexable = config('dlk.indexing') && ($index ?? true);
        $organization = ['@context'=>'https://schema.org','@type'=>'Organization','@id'=>config('dlk.site_url').'/#organization','name'=>'DLK Clothing Signatures Limited','alternateName'=>'DLK','url'=>config('dlk.site_url'),'description'=>'Garment, PPE, shoe and outsole manufacturing company in Lugbe, Abuja.','logo'=>config('dlk.site_url').'/images/dlk-logo-transparent.webp','image'=>[config('dlk.site_url').'/images/factory-exterior.webp',config('dlk.site_url').'/images/factory-floor.webp'],'telephone'=>'+234 703 986 3757','email'=>config('dlk.email'),'parentOrganization'=>['@type'=>'Organization','name'=>'DLK Resources LTD'],'contactPoint'=>array_map(fn($phone)=>['@type'=>'ContactPoint','telephone'=>$phone,'contactType'=>'customer service','availableLanguage'=>'English'],['+234 703 986 3757','+234 706 113 8610','+234 916 306 8397']),'address'=>['@type'=>'PostalAddress','streetAddress'=>'Plot A345, Emeka Nwafor Street, Near Setraco Quarters, Aco Amac Estate, Sabon Lugbe, Airport Road, Abuja.','addressLocality'=>'Abuja','addressRegion'=>'Federal Capital Territory','addressCountry'=>'NG']];
        $website = ['@context'=>'https://schema.org','@type'=>'WebSite','@id'=>config('dlk.site_url').'/#website','name'=>'DLK Clothing Signatures Limited','url'=>config('dlk.site_url'),'inLanguage'=>'en-NG','publisher'=>['@id'=>$organization['@id']]];
    @endphp
    <title>{{ $title }}</title><meta name="description" content="{{ $description }}">
    <meta name="robots" content="{{ $indexable ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, follow' }}">
    <link rel="canonical" href="{{ $canonical }}"><link rel="alternate" type="application/rss+xml" href="{{ config('dlk.site_url') }}/feed.xml">
    <meta property="og:type" content="{{ ($schema['@type'] ?? '') === 'Article' ? 'article' : 'website' }}">
    <meta property="og:site_name" content="DLK Clothing Signatures Limited"><meta property="og:locale" content="en_NG">
    <meta property="og:title" content="{{ $title }}"><meta property="og:description" content="{{ $description }}"><meta property="og:url" content="{{ $canonical }}"><meta property="og:image" content="{{ $image }}">
    <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{{ $title }}"><meta name="twitter:description" content="{{ $description }}"><meta name="twitter:image" content="{{ $image }}">
    <link rel="icon" href="/images/dlk-logo-transparent.webp"><link rel="stylesheet" href="/assets/site.css">
    <script type="application/ld+json">{!! json_encode($organization, JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT) !!}</script>
    <script type="application/ld+json">{!! json_encode($website, JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT) !!}</script>
    @isset($schema)<script type="application/ld+json">{!! json_encode(['@context'=>'https://schema.org','url'=>$canonical]+$schema,JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT) !!}</script>@endisset
</head>
<body class="flex min-h-full flex-col font-sans">
    <a href="#main-content" class="sr-only focus:not-sr-only">Skip to main content</a>
    @include('generated.header')
    <div id="main-content" class="flex-1">@yield('content')</div>
    @include('generated.footer')
    <script defer src="/assets/site.js"></script>
</body>
</html>
