<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Post;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class SiteController extends Controller
{
    private const SUFFIX = ' | DLK Clothing Signatures';

    public function home()
    {
        return $this->staticPage('home', 'DLK Clothing Signatures Limited | Industrial Gear, PPE & Uniforms', 'Garment, PPE, shoe and outsole manufacturing company in Lugbe, Abuja. Factory-direct bulk and retail supply.');
    }

    public function about()
    {
        return $this->staticPage('about', 'About Us'.self::SUFFIX, 'A garment, PPE, shoe and outsole manufacturing company with factories located in Lugbe, Abuja.');
    }

    public function factory()
    {
        return $this->staticPage('factory', 'Our Factory & Facilities'.self::SUFFIX, 'Garment, PPE, footwear and outsole production at our factory in Lugbe, Abuja.');
    }

    public function privacy()
    {
        return $this->staticPage('privacy', 'Privacy Policy'.self::SUFFIX, 'Privacy policy for DLK Clothing Signatures Limited.');
    }

    public function terms()
    {
        return $this->staticPage('terms', 'Terms & Conditions'.self::SUFFIX, 'Terms and conditions for DLK Clothing Signatures Limited.');
    }

    private function staticPage(string $page, string $title, string $description)
    {
        return view('site.static', compact('page', 'title', 'description'));
    }

    public function shop(Request $request)
    {
        return $this->catalogue($request, 'All products', Product::published());
    }

    public function category(Request $request, string $path)
    {
        if ($path === 'all-products') {
            return redirect('/shop', 301);
        }
        $category = Category::where('slug', Str::afterLast($path, '/'))->firstOrFail();
        if ($category->path() !== $path) {
            return redirect('/product-category/'.$category->path(), 301);
        }
        $query = Product::published()->whereHas('categories', fn ($q) => $q->whereIn('categories.id', $category->descendantIds()));

        return $this->catalogue($request, $category->name, $query);
    }

    public function arrivals(Request $request)
    {
        return $this->catalogue($request, 'New arrivals', Product::published()->where('is_new', true));
    }

    public function collection(Request $request, string $slug)
    {
        $collections = json_decode(file_get_contents(database_path('seed-data/catalogue.json')), true)['collections'];
        $collection = collect($collections)->firstWhere('slug', $slug);
        abort_unless($collection, 404);

        return $this->catalogue($request, $collection['name'], Product::published()->whereIn('slug', $collection['productSlugs']));
    }

    public function search(Request $request)
    {
        $term = Str::limit(trim($request->string('q')->toString()), 100, '');

        return $this->catalogue($request, 'Search', Product::published()->when($term, fn ($q) => $q->where(fn ($q) => $q->where('name', 'like', '%'.$term.'%')->orWhere('summary', 'like', '%'.$term.'%'))), false);
    }

    public function suggestions(Request $request)
    {
        $term = Str::limit(trim($request->string('q')->toString()), 100, '');
        if (! $term) {
            return response()->json(['products' => [], 'categories' => []]);
        }

        return response()->json(['products' => Product::published()->where('name', 'like', '%'.$term.'%')->limit(6)->get(['slug', 'name']), 'categories' => Category::where('name', 'like', '%'.$term.'%')->limit(4)->get(['slug', 'name'])]);
    }

    private function catalogue(Request $request, string $heading, $query, bool $index = true)
    {
        $categories = Category::whereNull('parent_id')->orderBy('name')->get();
        if ($request->filled('category') && $category = Category::where('slug', $request->string('category'))->first()) {
            $query->whereHas('categories', fn ($q) => $q->whereIn('categories.id', $category->descendantIds()));
        }
        $sort = $request->string('sort')->toString();
        $query->orderBy($sort === 'name-asc' || $sort === 'name-desc' ? 'name' : 'id', $sort === 'name-desc' ? 'desc' : 'asc');
        $products = $query->with('categories')->paginate(12)->withQueryString();
        $title = $heading.self::SUFFIX;
        $description = "Browse {$heading} in the DLK catalogue. Factory-direct PPE, uniforms, footwear and bags. Request a quote for pricing and availability.";
        $schema = ['@type' => 'CollectionPage', 'name' => $heading, 'mainEntity' => ['@type' => 'ItemList', 'numberOfItems' => $products->total(), 'itemListElement' => $products->map(fn ($product, $idx) => ['@type' => 'ListItem', 'position' => $products->firstItem() + $idx, 'url' => config('dlk.site_url').'/product/'.$product->slug, 'name' => $product->name])->all()]];

        return view('site.catalogue', compact('heading', 'categories', 'products', 'title', 'description', 'schema', 'index'));
    }

    public function product(string $slug)
    {
        $product = Product::published()->with('categories')->where('slug', $slug)->firstOrFail();
        $category = $product->categories->first();
        $related = Product::published()->where('id', '!=', $product->id)->with('categories')->limit(4)->get();
        $title = $product->seo_title ?: $product->name.self::SUFFIX;
        $description = $product->description();
        $image = $product->images[0] ?? '/images/factory-floor.webp';
        $schema = ['@type' => 'Product', '@id' => config('dlk.site_url').'/product/'.$product->slug.'#product', 'name' => $product->name, 'description' => $description, 'image' => array_map(fn ($path) => config('dlk.site_url').$path, $product->images), 'category' => $category?->name];

        return view('site.product', compact('product', 'category', 'related', 'title', 'description', 'image', 'schema'));
    }

    public function blog()
    {
        $posts = Post::published()->latest('published_at')->paginate(12);

        return view('site.blog', ['posts' => $posts, 'title' => 'Our Press'.self::SUFFIX, 'description' => 'Press releases and updates from DLK Clothing Signatures Limited.']);
    }

    public function article(string $slug)
    {
        $post = Post::published()->where('slug', $slug)->firstOrFail();
        $image = $post->image ?: '/images/factory-floor.webp';
        $schema = ['@type' => 'Article', 'headline' => $post->title, 'description' => $post->summary, 'datePublished' => $post->published_at->toIso8601String(), 'dateModified' => $post->updated_at->toIso8601String(), 'author' => ['@type' => 'Organization', 'name' => $post->author], 'publisher' => ['@id' => config('dlk.site_url').'/#organization'], 'image' => config('dlk.site_url').$image];

        return view('site.article', ['post' => $post, 'title' => $post->seo_title ?: $post->title.self::SUFFIX, 'description' => $post->seo_description ?: $post->summary, 'image' => $image, 'schema' => $schema]);
    }

    public function enquiry(Request $request)
    {
        $kind = $request->is('contact') ? 'contact' : 'quote';
        $product = $request->filled('product') ? Product::published()->where('slug', $request->string('product'))->first() : null;
        $categories = Category::orderBy('name')->get();

        return view('site.enquiry', ['kind' => $kind, 'product' => $product, 'categories' => $categories, 'title' => ($kind === 'contact' ? 'Contact Us' : 'Bulk & Custom Quote').self::SUFFIX, 'description' => 'Contact DLK Clothing Signatures in Abuja for enquiries and factory-direct orders.']);
    }

    public function cart()
    {
        return view('site.cart', ['title' => 'Cart'.self::SUFFIX, 'index' => false]);
    }

    public function assistance(Request $request)
    {
        $account = $request->is('my-account');

        return view('site.static', [
            'page' => $account ? 'account' : 'tracking',
            'title' => ($account ? 'My Account' : 'Order Tracking').self::SUFFIX,
            'index' => false,
        ]);
    }

    public function sitemap()
    {
        $paths = collect(['/', '/shop', '/about-us', '/factory', '/contact', '/bulk-custom', '/blog', '/privacy-policy', '/term-conditions']);
        $products = Product::published()->with('categories')->get();
        $collections = json_decode(file_get_contents(database_path('seed-data/catalogue.json')), true)['collections'];
        $categoryIds = $products->flatMap(fn (Product $product) => $product->categories->modelKeys())->unique();
        $paths = $paths->merge(collect($collections)->pluck('slug')->map(fn ($slug) => '/collections/'.$slug))
            ->merge(Category::all()->filter(fn (Category $category) => $categoryIds->intersect($category->descendantIds())->isNotEmpty())->map(fn ($category) => '/product-category/'.$category->path()))
            ->merge(Post::published()->pluck('slug')->map(fn ($slug) => '/blog/'.$slug));

        return response()->view('site.sitemap', compact('paths', 'products'))->header('Content-Type', 'application/xml; charset=UTF-8');
    }

    public function robots()
    {
        return response("User-agent: *\n".(config('dlk.indexing') ? "Allow: /\nDisallow: /admin/\nDisallow: /cart\nDisallow: /search\n" : "Disallow: /\n").'Sitemap: '.config('dlk.site_url')."/sitemap.xml\n", 200, ['Content-Type' => 'text/plain']);
    }

    public function feed()
    {
        return response()->view('site.feed',['posts' => Post::published()->latest('published_at')->limit(30)->get()])->header('Content-Type','application/rss+xml; charset=UTF-8');
    }
}
