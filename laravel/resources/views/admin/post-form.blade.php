@extends('admin.layout')
@section('title',$post->exists?'Edit article':'New article')
@section('content')
<h1>{{ $post->exists?'Edit article':'New article' }}</h1><a href="{{ route('admin.posts') }}">← Blog articles</a>
<form class="panel" method="post" enctype="multipart/form-data" action="{{ $post->exists?route('admin.posts.update',$post):route('admin.posts.store') }}">@csrf @if($post->exists)@method('PUT')@endif
<div class="fields"><label>Title<input required name="title" value="{{ old('title',$post->title) }}"></label><label>URL slug<input required pattern="[A-Za-z0-9_-]+" name="slug" value="{{ old('slug',$post->slug) }}" @readonly($post->exists)></label></div>
<label>Summary<textarea required name="summary" maxlength="1000">{{ old('summary',$post->summary) }}</textarea></label>
<label>Article body<textarea required name="body" rows="12">{{ old('body',$post->body) }}</textarea></label>
<div class="fields"><label>Author<input required name="author" value="{{ old('author',$post->author??'DLK Clothing Signatures') }}"></label><label>Publish date (leave blank for draft)<input type="datetime-local" name="published_at" value="{{ old('published_at',$post->published_at?->format('Y-m-d\TH:i')) }}"></label></div>
@if($post->image)<div class="image-thumb"><img src="{{ $post->image }}" alt="Current featured photo"></div>@endif
<label>Featured photo<input type="file" name="image" accept="image/jpeg,image/png,image/webp"></label>
<div class="fields"><label>SEO title<input name="seo_title" value="{{ old('seo_title',$post->seo_title) }}"></label><label>SEO description<textarea name="seo_description">{{ old('seo_description',$post->seo_description) }}</textarea></label></div><button>Save article</button>
</form>
@endsection
