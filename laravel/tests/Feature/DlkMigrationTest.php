<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Enquiry;
use App\Models\Post;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\File;
use Tests\TestCase;

class DlkMigrationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed();
    }

    public function test_catalogue_and_public_routes_use_seeded_data(): void
    {
        $this->assertDatabaseCount('products', 89);
        $this->assertDatabaseCount('posts', 2);
        $product = Product::published()->first();
        $this->get('/')->assertOk()->assertSee('Explore the range');
        $this->get('/shop')->assertOk()->assertSee($product->name);
        $this->get('/product/'.$product->slug)->assertOk()->assertSee($product->name)->assertSee('application/ld+json');
        $this->get('/product-category/'.$product->categories->first()->path())->assertOk();
        $this->get('/blog')->assertOk();
        $this->get('/sitemap.xml')->assertOk()->assertSee('/product/'.$product->slug);
        $this->get('/sitemap.xml')->assertSee('<image:image>', false)->assertSee('/collections/peak-picks');
        $this->get('/feed.xml')->assertOk();
        $this->get('/contact')->assertOk()->assertSee('Precious');
        $this->get('/bulk-custom?cart=1')->assertOk()->assertSee('Your selected items');
        foreach (Product::all() as $item) {
            foreach ($item->images as $image) {
                $this->assertFileExists(public_path(ltrim($image, '/')));
            }
        }
    }

    public function test_admin_signs_in_and_uploads_a_product_photo(): void
    {
        $admin = User::factory()->create();
        $admin->is_admin = true;
        $admin->save();
        $this->post('/admin/login', ['email' => $admin->email, 'password' => 'password'])
            ->assertRedirect('/admin');

        $originalPublicPath = public_path();
        $temporaryPublicPath = sys_get_temp_dir().'/dlk-'.bin2hex(random_bytes(8));
        File::makeDirectory($temporaryPublicPath.'/uploads', 0755, true);
        $this->app->usePublicPath($temporaryPublicPath);

        try {
            $photo = UploadedFile::fake()->createWithContent(
                'factory.webp',
                File::get($originalPublicPath.'/images/factory-floor.webp')
            );
            $this->post('/admin/products', [
                'name' => 'QA product upload',
                'slug' => 'qa-product-upload',
                'categories' => [Category::firstOrFail()->id],
                'published' => 1,
                'images' => [$photo],
            ])->assertRedirect(route('admin.products'));
            $product = Product::where('slug', 'qa-product-upload')->firstOrFail();
            $this->assertFileExists(public_path(ltrim($product->images[0], '/')));
            $this->get('/product/qa-product-upload')->assertOk()->assertSee($product->images[0]);
        } finally {
            $this->app->usePublicPath($originalPublicPath);
            File::deleteDirectory($temporaryPublicPath);
        }

        $this->post('/admin/logout')->assertRedirect('/admin/login');
        $this->assertGuest();
    }

    public function test_admin_authorization_and_product_publication(): void
    {
        $this->get('/admin')->assertRedirect('/admin/login');
        $user = User::factory()->create();
        $this->actingAs($user)->get('/admin')->assertForbidden();
        $user->is_admin = true;
        $user->save();
        $this->actingAs($user)->get('/admin')->assertOk();
        $product = Product::first();
        $this->get('/admin/products/'.$product->id.'/edit')->assertOk();
        $this->put('/admin/products/'.$product->id, [
            'name' => 'Updated catalogue product', 'slug' => $product->slug, 'categories' => $product->categories->pluck('id')->all(), 'published' => 1,
        ])->assertRedirect(route('admin.products'));
        $this->get('/product/'.$product->slug)->assertOk()->assertSee('Updated catalogue product');
        $this->put('/admin/products/'.$product->id, [
            'name' => 'Updated catalogue product', 'slug' => $product->slug, 'categories' => $product->categories->pluck('id')->all(), 'published' => 0,
        ])->assertRedirect(route('admin.products'));
        $this->get('/product/'.$product->slug)->assertNotFound();
    }

    public function test_only_admins_can_delete_products_and_reseeding_keeps_them_deleted(): void
    {
        $product = Product::published()->firstOrFail();
        $admin = User::factory()->create();
        $staff = User::factory()->create();
        $admin->forceFill(['is_admin' => true])->save();
        $path = '/admin/products/'.$product->id;
        $publicPath = '/product/'.$product->slug;

        $this->delete($path)->assertRedirect('/admin/login');
        $this->actingAs($staff)->delete($path)->assertForbidden();
        $this->get($publicPath)->assertOk();

        $this->actingAs($admin)->get($path.'/edit')->assertOk()->assertSee('Delete product');
        $this->delete($path)->assertRedirect(route('admin.products'));
        $this->assertSoftDeleted($product);
        $this->get($path.'/edit')->assertNotFound();
        $this->get($publicPath)->assertNotFound();
        $this->get('/sitemap.xml')->assertDontSee($publicPath);

        $this->seed();
        $this->assertSoftDeleted($product);
        $this->assertDatabaseCount('products', 89);
    }

    public function test_admin_can_publish_blog_and_drafts_remain_private(): void
    {
        $admin = User::factory()->create();
        $admin->is_admin = true;
        $admin->save();
        $this->actingAs($admin)->post('/admin/posts', [
            'title' => 'Factory news test', 'slug' => 'factory-news-test', 'summary' => 'Test news summary', 'body' => 'Test article body', 'author' => 'DLK', 'published_at' => now()->subMinute()->toDateTimeString(),
        ])->assertRedirect(route('admin.posts'));
        $this->get('/blog/factory-news-test')->assertOk()->assertSee('Test article body');
        $this->get('/feed.xml')->assertSee('factory-news-test');
        $post = Post::where('slug', 'factory-news-test')->firstOrFail();
        $post->update(['published_at' => now()->addDay()]);
        $this->get('/blog/factory-news-test')->assertNotFound();
        $this->get('/sitemap.xml')->assertDontSee('factory-news-test');
    }

    public function test_quote_is_validated_and_persisted_with_whatsapp_draft(): void
    {
        $product = Product::first();
        $fields = ['name' => 'Synthetic buyer', 'email' => 'buyer@example.test', 'phone' => '+2347000000000', 'delivery_location' => 'Abuja', 'channel' => 'whatsapp', 'cart_items' => json_encode([['slug' => $product->slug, 'quantity' => 3]])];
        $this->from('/bulk-custom?cart=1')->post('/enquiries/quote', $fields)->assertRedirect('/bulk-custom?cart=1')->assertSessionHas('enquiry_result');
        $record = Enquiry::firstOrFail();
        $this->assertSame($product->name, $record->items[0]['name']);
        $this->assertSame(3, $record->items[0]['quantity']);
        $this->assertStringContainsString('2347039863757', session('enquiry_result.whatsapp'));
        $fields['cart_items'] = json_encode([['slug' => 'invalid', 'quantity' => 3]]);
        $this->post('/enquiries/quote', $fields)->assertSessionHasErrors('cart_items');
        $this->assertDatabaseCount('enquiries',1);
    }
}
