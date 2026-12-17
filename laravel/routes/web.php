<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\EnquiryController;
use App\Http\Controllers\SiteController;
use Illuminate\Support\Facades\Route;

Route::controller(SiteController::class)->group(function () {
    Route::get('/', 'home');
    Route::get('/shop', 'shop');
    Route::get('/product/{slug}', 'product');
    Route::get('/product-category/{path}', 'category')->where('path', '.*');
    Route::get('/collections/{slug}', 'collection');
    Route::get('/new-arrivals', 'arrivals');
    Route::get('/search', 'search');
    Route::get('/catalogue-suggestions', 'suggestions')->middleware('throttle:60,1');
    Route::get('/about-us', 'about');
    Route::get('/factory', 'factory');
    Route::get('/contact', 'enquiry');
    Route::get('/bulk-custom', 'enquiry');
    Route::get('/cart', 'cart');
    Route::get('/blog', 'blog');
    Route::get('/blog/{slug}', 'article');
    Route::get('/my-account', 'assistance');
    Route::get('/order-tracking', 'assistance');
    Route::get('/privacy-policy', 'privacy');
    Route::get('/term-conditions', 'terms');
    Route::get('/sitemap.xml', 'sitemap');
    Route::get('/robots.txt', 'robots');
    Route::get('/feed.xml', 'feed');
});
Route::permanentRedirect('/vp-osinbajo-visits-to-dlk-clothing-signature-limited', '/blog/vp-osinbajo-visits-to-dlk-clothing-signature-limited');
Route::permanentRedirect('/dlk-exhibiting-at-intra-africa-trade-fair', '/blog/dlk-exhibiting-at-intra-africa-trade-fair');
Route::post('/enquiries/{kind}', [EnquiryController::class, 'submit'])->whereIn('kind', ['quote', 'contact'])->middleware('throttle:6,1');
Route::prefix('admin')->name('admin.')->controller(AdminController::class)->group(function () {
    Route::get('/login', 'loginForm')->name('login');
    Route::post('/login', 'login')->middleware('throttle:5,1')->name('authenticate');
    Route::middleware('admin')->group(function () {
        Route::get('/', 'dashboard')->name('dashboard');
        Route::post('/logout', 'logout')->name('logout');
        Route::get('/products', 'products')->name('products');
        Route::get('/products/create', 'productForm')->name('products.create');
        Route::get('/products/{product}/edit', 'productForm')->name('products.edit');
        Route::post('/products', 'saveProduct')->name('products.store');
        Route::put('/products/{product}', 'saveProduct')->name('products.update');
        Route::get('/categories', 'categories')->name('categories');
        Route::post('/categories', 'saveCategory')->name('categories.store');
        Route::put('/categories/{category}', 'saveCategory')->name('categories.update');
        Route::get('/posts', 'posts')->name('posts');
        Route::get('/posts/create', 'postForm')->name('posts.create');
        Route::get('/posts/{post}/edit', 'postForm')->name('posts.edit');
        Route::post('/posts', 'savePost')->name('posts.store');
        Route::put('/posts/{post}', 'savePost')->name('posts.update');
        Route::get('/enquiries','enquiries')->name('enquiries');
        Route::patch('/enquiries/{enquiry}','updateEnquiry')->name('enquiries.update');
    });
});
