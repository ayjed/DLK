@extends('admin.layout')
@section('title','Blog articles')
@section('content')
<div class="toolbar"><div><h1>Blog articles</h1><p>Manage factory news, events and announcements.</p></div><a class="btn" href="{{ route('admin.posts.create') }}">New article</a></div>
<div class="panel table-wrap"><table><thead><tr><th>Article</th><th>Author</th><th>Publication</th><th></th></tr></thead><tbody>@forelse($posts as $post)<tr><td><strong>{{ $post->title }}</strong></td><td>{{ $post->author }}</td><td><span class="badge">{{ !$post->published_at?'Draft':($post->published_at->isFuture()?'Scheduled':'Published') }}</span><br>{{ $post->published_at?->format('Y-m-d H:i') }}</td><td><a href="{{ route('admin.posts.edit',$post) }}">Edit</a></td></tr>@empty<tr><td colspan="4">No articles yet.</td></tr>@endforelse</tbody></table><div class="pagination">{{ $posts->links() }}</div></div>
@endsection
