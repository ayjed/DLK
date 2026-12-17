<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Post;
use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $source = json_decode(file_get_contents(database_path('seed-data/catalogue.json')), true, flags: JSON_THROW_ON_ERROR);
        DB::transaction(function () use ($source) {
            $this->categories($source['categories']);
            foreach ($source['products'] as $item) {
                $product = Product::withTrashed()->firstOrCreate(['slug' => $item['slug']], [
                    'name' => $item['name'], 'summary' => $item['summary'] ?? null, 'details' => $item['details'] ?? [],
                    'regulatory' => $item['regulatory'] ?? null, 'images' => $item['images'], 'price_ngn' => null,
                    'published' => true, 'is_new' => $item['isNew'] ?? false,
                ]);
                if ($product->wasRecentlyCreated) {
                    $product->categories()->sync(Category::whereIn('slug', $item['categorySlugs'])->pluck('id'));
                }
            }
            foreach ($source['posts'] as $post) {
                Post::firstOrCreate(['slug' => $post['slug']], [
                    'title' => $post['title'], 'summary' => $post['summary'], 'body' => $post['body'], 'published_at' => $post['date'],
                ]);
            }
        });
    }

    private function categories(array $categories, ?int $parent = null): void
    {
        foreach ($categories as $item) {
            if ($item['slug'] === 'all-products') {
                continue;
            }
            $category = Category::firstOrCreate(['slug' => $item['slug']], ['name' => $item['name'], 'parent_id' => $parent]);
            $this->categories($item['children'] ?? [], $category->id);
        }
    }
}
