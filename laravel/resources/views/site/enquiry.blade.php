@extends('site.layout')
@section('content')
<main class="dlk-page">
    @include('site.breadcrumb',['crumbs'=>[['name'=>$kind==='contact'?'Contact':'Bulk & Custom']]])
    <h1 class="dlk-heading">{{ $kind==='contact'?'Contact us':'Request a bulk or custom quote' }}</h1>
    <p class="mt-3 text-mute">Tell us how we can help. Our Abuja team will respond to your enquiry.</p>
    <div class="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
            @if($errors->any())<div role="alert" class="border border-brand p-4 text-sm text-brand"><ul>@foreach($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul></div>@endif
            @if($result=session('enquiry_result'))
                <div role="status" class="border border-line bg-fog p-6">
                    <h2 class="font-display text-xl font-bold">Enquiry recorded</h2>
                    <p class="mt-3 text-sm">Reference {{ $result['reference'] }}. Your enquiry is saved with DLK.</p>
                    @if($result['mail_sent'])<p class="mt-2 text-sm">The email notification was accepted by the mail service.</p>@else<p class="mt-2 text-sm">Send your prepared message via WhatsApp or email to contact the team directly.</p>@endif
                    <div class="mt-5 flex flex-wrap gap-3"><a class="dlk-button" target="_blank" rel="noopener noreferrer" href="{{ $result['whatsapp'] }}">Open WhatsApp</a><a class="dlk-button dlk-outline" href="{{ $result['email'] }}">Open email</a></div>
                    <details class="mt-5"><summary class="cursor-pointer">Review message</summary><p class="mt-2 whitespace-pre-wrap text-sm">{{ $result['message'] }}</p></details>
                </div>
            @else
                <form method="post" action="/enquiries/{{ $kind }}" class="dlk-form space-y-6">
                    @csrf
                    <div style="position:absolute;left:-10000px" aria-hidden="true"><label>Leave blank<input name="website" tabindex="-1" autocomplete="off"></label></div>
                    @if($kind==='quote' && request('cart')==='1')
                        <div class="border border-line bg-fog p-5"><div class="flex justify-between"><h2 class="font-semibold">Your selected items</h2><a class="underline" href="/cart">Edit cart</a></div><ul id="quote-items" class="mt-3 text-sm"></ul><p id="quote-empty" class="mt-3 text-sm">Your cart is empty. Select a category below.</p></div>
                        <input type="hidden" name="cart_items" value="[]">
                    @endif
                    @if($product)<div class="border border-line bg-fog p-4">Requesting quote for <strong>{{ $product->name }}</strong></div><input type="hidden" name="product" value="{{ $product->slug }}">@endif
                    <div class="grid gap-5 sm:grid-cols-2">
                        <label>Full name *<input required name="name" value="{{ old('name') }}" autocomplete="name" maxlength="120" class="dlk-field"></label>
                        <label>Email *<input required type="email" name="email" value="{{ old('email') }}" autocomplete="email" maxlength="254" class="dlk-field"></label>
                        <label>Phone {{ $kind==='quote'?'*':'(optional)' }}<input @required($kind==='quote') type="tel" name="phone" value="{{ old('phone') }}" autocomplete="tel" maxlength="32" class="dlk-field"></label>
                        <label>Organisation (optional)<input name="organisation" value="{{ old('organisation') }}" autocomplete="organization" maxlength="160" class="dlk-field"></label>
                    </div>
                    @if($kind==='quote')
                        <div id="quote-single" class="grid gap-5 sm:grid-cols-2">
                            @unless($product)<label>Product category *<select id="category" required name="category" class="dlk-field"><option value="">Select a category</option>@foreach($categories as $category)<option value="{{ $category->slug }}" @selected(old('category')===$category->slug)>{{ $category->name }}</option>@endforeach</select></label>@endunless
                            <label>Quantity *<input id="quantity" required type="number" min="1" max="99999" name="quantity" value="{{ old('quantity',1) }}" class="dlk-field"></label>
                        </div>
                        <label>Delivery location *<input name="delivery_location" required maxlength="180" value="{{ old('delivery_location') }}" placeholder="City, state or country" class="dlk-field"></label>
                        <fieldset><legend class="font-semibold text-sm">Customisation</legend><div class="mt-2 grid gap-3 sm:grid-cols-2">@foreach(['Logo embroidery','Logo print','Custom colours','Custom sizes'] as $option)<label class="border border-line p-3"><input type="checkbox" name="customisation[]" value="{{ $option }}" @checked(in_array($option,old('customisation',[])))> {{ $option }}</label>@endforeach</div></fieldset>
                    @else
                        <label>Subject *<input required maxlength="150" name="subject" value="{{ old('subject') }}" class="dlk-field"></label>
                    @endif
                    <label>{{ $kind==='contact'?'Message *':'Additional requirements (optional)' }}<textarea @required($kind==='contact') name="message" maxlength="1500" rows="5" class="dlk-field">{{ old('message') }}</textarea></label>
                    <p class="text-xs text-mute">DLK uses these details to respond to your enquiry. See our <a href="/privacy-policy" class="underline">Privacy Policy</a>.</p>
                    <div class="flex flex-wrap gap-3"><button name="channel" value="website" class="dlk-button">{{ $kind==='contact'?'Send message':'Submit quote request' }}</button><button name="channel" value="whatsapp" class="dlk-button dlk-outline">Continue via WhatsApp</button></div>
                </form>
            @endif
        </div>
        <aside class="space-y-6">
            <h2 class="font-display text-xl font-bold">Speak with DLK</h2>
            <ul class="divide-y divide-line border-y border-line text-sm">@foreach(['Precious'=>'+234 703 986 3757','Nkiru'=>'+234 706 113 8610','Saliu'=>'+234 916 306 8397'] as $name=>$phone)<li class="flex justify-between py-3"><strong>{{ $name }}</strong><a class="underline" href="tel:{{ str_replace(' ','',$phone) }}">{{ $phone }}</a></li>@endforeach</ul>
            <div class="flex flex-wrap gap-3"><a class="dlk-button" href="mailto:{{ config('dlk.email') }}">Email DLK</a><a class="dlk-button dlk-outline" target="_blank" rel="noopener noreferrer" href="https://wa.me/{{ config('dlk.whatsapp') }}">WhatsApp Precious</a></div>
            <div class="border border-line bg-fog p-6"><h2 class="text-xs uppercase font-semibold text-mute">Factory address</h2><address class="mt-3 not-italic text-sm">Plot A345, Emeka Nwafor Street, Near Setraco Quarters, Aco Amac Estate, Sabon Lugbe, Airport Road, Abuja.</address><a class="mt-3 inline-block underline text-sm" href="https://www.google.com/maps/search/?api=1&query=DLK%20Clothing%20Signatures%20Lugbe%20Abuja">Get directions</a></div>
            @if($kind==='quote')<div class="border-t border-line pt-5"><h2 class="font-semibold">How do I get a price and delivery estimate?</h2><p class="mt-2 text-sm text-mute">Send your product list, quantities, customisation requirements and delivery location. DLK can confirm pricing, availability and lead times.</p></div>@endif
        </aside>
    </div>
</main>
@endsection
