<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>@yield('title','Administration') | DLK</title><link rel="stylesheet" href="/assets/admin.css"></head>
<body><header><strong><img src="/images/dlk-logo-transparent.webp" alt="DLK"> DLK Administration</strong>@if(auth()->check())<form method="post" action="{{ route('admin.logout') }}">@csrf<button>Sign out</button></form>@endif</header>
@if(auth()->check())<div class="shell"><aside aria-label="Administration navigation">@foreach(['dashboard'=>'Overview','products'=>'Products','categories'=>'Categories','posts'=>'Blog articles','enquiries'=>'Enquiries'] as $route=>$label)<a href="{{ route('admin.'.$route) }}" @if(request()->routeIs('admin.'.$route.'*')) aria-current="page" @endif>{{ $label }}</a>@endforeach<a href="/" target="_blank" rel="noopener">View website ↗</a></aside>@endif
<main>
@if(session('status'))<div role="status" class="notice">{{ session('status') }}</div>@endif
@if($errors->any())<div role="alert" class="error"><ul>@foreach($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul></div>@endif
@yield('content')
</main>@if(auth()->check())</div>@endif</body></html>
