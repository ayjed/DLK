@php
    $crumbs = [['name'=>'Home','path'=>'/'],...($crumbs ?? [])];
    $elements = collect($crumbs)->values()->map(fn($crumb,$idx)=>['@type'=>'ListItem','position'=>$idx+1,'name'=>$crumb['name'],'item'=>config('dlk.site_url').($crumb['path'] ?? request()->getPathInfo())])->all();
@endphp
<nav aria-label="Breadcrumb" class="dlk-breadcrumb">
    @foreach($crumbs as $crumb)
        @if(!$loop->first)<span aria-hidden="true">/</span>@endif
        @if(isset($crumb['path']))<a href="{{ $crumb['path'] }}">{{ $crumb['name'] }}</a>@else<span aria-current="page">{{ $crumb['name'] }}</span>@endif
    @endforeach
</nav>
<script type="application/ld+json">{!! json_encode(['@context'=>'https://schema.org','@type'=>'BreadcrumbList','itemListElement'=>$elements],JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT) !!}</script>
