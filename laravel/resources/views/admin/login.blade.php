@extends('admin.layout')
@section('title','Sign in')
@section('content')
<div class="login"><h1>Admin sign in</h1><p>Manage the DLK catalogue, blog and enquiries.</p><form method="post" action="{{ route('admin.authenticate') }}">@csrf<label>Email address<input required type="email" name="email" autocomplete="username" value="{{ old('email') }}"></label><label>Password<input required type="password" name="password" autocomplete="current-password"></label><button>Sign in</button></form></div>
@endsection
