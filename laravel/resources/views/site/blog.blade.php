@extends('site.layout')
@section('content')
<main class="dlk-page">
    @include('site.breadcrumb',['crumbs'=>[['name'=>'Our Press']]])
    <h1 class="dlk-heading">Our press</h1>
    <div class="mt-8 divide-y divide-line border-y border-line">
        @forelse($posts as $post)
            <article class="py-6">
                @if($post->image)<a href="/blog/{{ $post->slug }}"><img class="w-full max-w-xl mb-4" src="{{ $post->image }}" alt="{{ $post->title }}"></a>@endif
                <time datetime="{{ $post->published_at->toDateString() }}" class="text-xs uppercase text-mute">{{ $post->published_at->format('j F Y') }}</time>
                <h2 class="mt-2 font-display text-lg font-bold uppercase"><a href="/blog/{{ $post->slug }}" class="hover:text-brand">{{ $post->title }}</a></h2>
                <p class="mt-2 text-sm text-mute">{{ $post->summary }}</p>
            </article>
        @empty <p class="py-6">Check back for more news.</p> @endforelse
    </div><div class="dlk-pagination mt-8">{{ $posts->links() }}</div>
</main>
@endsection
