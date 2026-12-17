<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Enquiry;
use App\Models\Post;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class AdminController extends Controller
{
    public function loginForm()
    {
        return view('admin.login');
    }

    public function login(Request $request)
    {
        $credentials = $request->validate(['email' => 'required|email', 'password' => 'required|string']);
        if (! Auth::attempt($credentials + ['is_admin' => true])) {
            return back()->withErrors(['email' => 'Invalid administrator credentials.'])->onlyInput('email');
        }
        $request->session()->regenerate();

        return redirect()->route('admin.dashboard');
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.login');
    }

    public function dashboard()
    {
        return view('admin.dashboard', ['products' => Product::count(), 'posts' => Post::count(), 'categories' => Category::count(), 'enquiries' => Enquiry::where('status', 'new')->count(), 'recent' => Enquiry::latest()->limit(5)->get()]);
    }

    public function products(Request $request)
    {
        return view('admin.products', ['products' => Product::with('categories')->when($request->filled('q'), fn ($q) => $q->where('name', 'like', '%'.$request->string('q').'%'))->orderBy('name')->paginate(20)->withQueryString()]);
    }

    public function productForm(?Product $product = null)
    {
        return view('admin.product-form', ['product' => $product ?? new Product, 'categories' => Category::orderBy('name')->get()]);
    }

    public function saveProduct(Request $request, ?Product $product = null)
    {
        $product ??= new Product;
        $data = $request->validate([
            'name' => 'required|string|max:255', 'slug' => ['required', 'alpha_dash', 'max:255', Rule::unique('products', 'slug')->ignore($product->id)],
            'summary' => 'nullable|string|max:5000', 'details' => 'nullable|string|max:20000', 'regulatory' => 'nullable|string|max:255',
            'categories' => 'required|array|min:1', 'categories.*' => 'integer|distinct|exists:categories,id',
            'images' => 'nullable|array|max:8', 'images.*' => 'image|mimes:jpeg,png,webp|max:8192',
            'remove_images' => 'nullable|array', 'remove_images.*' => 'string', 'price_ngn' => 'nullable|numeric|min:0|max:999999999999',
            'seo_title' => 'nullable|string|max:255', 'seo_description' => 'nullable|string|max:500',
        ]);
        if ($product->exists && $product->slug !== $data['slug']) {
            return back()->withErrors(['slug' => 'Existing product URLs are permanent.'])->withInput();
        }
        $images = array_values(array_diff($product->images ?? [], $data['remove_images'] ?? []));
        foreach ($request->file('images', []) as $file) {
            $images[] = $this->storeImage($file);
        }
        if ($request->boolean('published') && ! $images) {
            return back()->withErrors(['images' => 'Published products require an image.'])->withInput();
        }
        DB::transaction(function () use ($product, $data, $request, $images) {
            $product->fill(collect($data)->except(['categories', 'images', 'remove_images', 'details'])->all());
            $product->details = array_values(array_filter(array_map('trim', preg_split('/\R/', $data['details'] ?? '') ?: [])));
            $product->images = $images;
            $product->published = $request->boolean('published');
            $product->is_new = $request->boolean('is_new');
            $product->save();
            $product->categories()->sync($data['categories']);
        });

        return redirect()->route('admin.products')->with('status', 'Product saved.');
    }

    public function deleteProduct(Product $product)
    {
        $product->delete();

        return redirect()->route('admin.products')->with('status', 'Product deleted from the catalogue.');
    }

    public function categories()
    {
        return view('admin.categories', ['categories' => Category::with('parent')->orderBy('name')->get()]);
    }

    public function saveCategory(Request $request, ?Category $category = null)
    {
        $category ??= new Category;
        $data = $request->validate(['name' => 'required|string|max:255', 'slug' => ['required', 'alpha_dash', 'max:255', Rule::unique('categories', 'slug')->ignore($category->id)], 'parent_id' => 'nullable|integer|exists:categories,id']);
        if ($category->exists && ($category->slug !== $data['slug'] || $category->parent_id != ($data['parent_id'] ?? null))) {
            return back()->withErrors(['slug' => 'Existing category paths are permanent.']);
        }
        $category->fill($data)->save();

        return redirect()->route('admin.categories')->with('status', 'Category saved.');
    }

    public function posts()
    {
        return view('admin.posts', ['posts' => Post::latest()->paginate(20)]);
    }

    public function postForm(?Post $post = null)
    {
        return view('admin.post-form', ['post' => $post ?? new Post]);
    }

    public function savePost(Request $request, ?Post $post = null)
    {
        $post ??= new Post;
        $data = $request->validate([
            'title' => 'required|string|max:255', 'slug' => ['required', 'alpha_dash', 'max:255', Rule::unique('posts', 'slug')->ignore($post->id)],
            'summary' => 'required|string|max:1000', 'body' => 'required|string|max:100000', 'author' => 'required|string|max:255',
            'published_at' => 'nullable|date', 'image' => 'nullable|image|mimes:jpeg,png,webp|max:8192',
            'seo_title' => 'nullable|string|max:255', 'seo_description' => 'nullable|string|max:500',
        ]);
        if ($post->exists && $post->slug !== $data['slug']) {
            return back()->withErrors(['slug' => 'Existing blog URLs are permanent.'])->withInput();
        }
        if ($request->hasFile('image')) {
            $data['image'] = $this->storeImage($request->file('image'));
        } else {
            unset($data['image']);
        }
        $post->fill($data)->save();

        return redirect()->route('admin.posts')->with('status', 'Article saved.');
    }

    public function enquiries()
    {
        return view('admin.enquiries', ['enquiries' => Enquiry::with('assignee')->latest()->paginate(25)]);
    }

    public function updateEnquiry(Request $request, Enquiry $enquiry)
    {
        $data = $request->validate(['status' => 'required|in:new,in_progress,closed']);
        $enquiry->update($data);

        return redirect()->route('admin.enquiries')->with('status', 'Enquiry updated.');
    }

    private function storeImage(UploadedFile $file): string
    {
        $extension = match ($file->getMimeType()) {
            'image/jpeg' => 'jpg',
            'image/png' => 'png',
            'image/webp' => 'webp',
            default => throw ValidationException::withMessages(['images' => 'Choose a JPEG, PNG or WebP image.']),
        };
        $name = Str::uuid().'.'.$extension;
        $file->move(public_path('uploads'), $name);

        return '/uploads/'.$name;
    }
}
