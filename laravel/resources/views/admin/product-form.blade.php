@extends('admin.layout')
@section('title',$product->exists?'Edit product':'Add product')
@section('content')
<h1>{{ $product->exists?'Edit product':'Add product' }}</h1><a href="{{ route('admin.products') }}">← Products</a>
<form class="panel" method="post" enctype="multipart/form-data" action="{{ $product->exists?route('admin.products.update',$product):route('admin.products.store') }}">@csrf @if($product->exists)@method('PUT')@endif
<div class="fields"><label>Product name<input required maxlength="255" name="name" value="{{ old('name',$product->name) }}"></label><label>URL slug<input required pattern="[A-Za-z0-9_-]+" name="slug" value="{{ old('slug',$product->slug) }}" @readonly($product->exists)></label></div>
<label>Summary<textarea name="summary">{{ old('summary',$product->summary) }}</textarea></label><label>Specifications (one per line)<textarea name="details">{{ old('details',implode("\n",$product->details??[])) }}</textarea></label>
<div class="fields"><label>Regulatory information<input name="regulatory" value="{{ old('regulatory',$product->regulatory) }}"></label><label>Internal price (NGN, optional)<input type="number" name="price_ngn" min="0" step=".01" value="{{ old('price_ngn',$product->price_ngn) }}"><small>Public catalogue remains quote-only.</small></label></div>
<label>Categories<select multiple required size="8" name="categories[]">@foreach($categories as $category)<option value="{{ $category->id }}" @selected(in_array($category->id,old('categories',$product->exists?$product->categories->pluck('id')->all():[])))>{{ $category->name }}</option>@endforeach</select></label>
<h2>Product photos</h2><div class="images">@foreach($product->images??[] as $image)<div class="image-thumb"><img src="{{ $image }}" alt=""><label><input type="checkbox" name="remove_images[]" value="{{ $image }}"> Remove from product</label></div>@endforeach</div>
<label>Add photos (JPEG, PNG or WebP, up to 8 MB each)<input type="file" name="images[]" multiple accept="image/jpeg,image/png,image/webp"></label>
<div class="fields"><label>SEO title<input name="seo_title" maxlength="255" value="{{ old('seo_title',$product->seo_title) }}"></label><label>SEO description<textarea name="seo_description" maxlength="500">{{ old('seo_description',$product->seo_description) }}</textarea></label></div>
<input type="hidden" name="published" value="0"><label><input type="checkbox" name="published" value="1" @checked(old('published',$product->published))> Published on website</label>
<input type="hidden" name="is_new" value="0"><label><input type="checkbox" name="is_new" value="1" @checked(old('is_new',$product->is_new))> New arrival</label>
<button>Save product</button>
</form>
@if($product->exists)
    <section class="panel" aria-labelledby="delete-product-heading">
        <h2 id="delete-product-heading">Delete product</h2>
        <p>This removes {{ $product->name }} from the public catalogue and the admin product list.</p>
        <details>
            <summary>Review deletion</summary>
            <form method="post" action="{{ route('admin.products.destroy', $product) }}">
                @csrf
                @method('DELETE')
                <p>Confirm deletion of {{ $product->name }}.</p>
                <button>Delete product</button>
            </form>
        </details>
    </section>
@endif
@endsection
