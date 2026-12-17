@extends('site.layout')
@section('content')
<main class="dlk-page">
    @include('site.breadcrumb',['crumbs'=>[['name'=>'Our Press','path'=>'/blog'],['name'=>$post->title]]])
    <article class="max-w-3xl">
        <time datetime="{{ $post->published_at->toDateString() }}" class="text-xs uppercase text-mute">{{ $post->published_at->format('j F Y') }}</time>
        <h1 class="dlk-heading mt-2">{{ $post->title }}</h1>
        <p class="mt-4 text-base leading-relaxed">{{ $post->summary }}</p>
        @if($post->image)<img src="{{ $post->image }}" alt="{{ $post->title }}" class="mt-6 w-full">@endif
        <div class="mt-6 text-mute text-sm leading-relaxed">{!! nl2br(e($post->body)) !!}</div>
        <p class="mt-6 text-xs text-mute">By {{ $post->author }}</p>
        <a href="/blog" class="dlk-button dlk-outline mt-8">Back to press</a>
    </article>
</main>
@endsection
