<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Product extends Model
{
    use SoftDeletes;

    protected $fillable = ['slug', 'name', 'summary', 'details', 'regulatory', 'images', 'price_ngn', 'published', 'is_new', 'seo_title', 'seo_description'];

    protected function casts(): array
    {
        return ['details' => 'array', 'images' => 'array', 'published' => 'boolean', 'is_new' => 'boolean', 'price_ngn' => 'decimal:2'];
    }

    public function categories(): BelongsToMany
    {
        return $this->belongsToMany(Category::class);
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('published', true);
    }

    public function description(): string
    {
        return $this->seo_description ?: ($this->summary ?: ($this->name.'. '.implode('; ', array_slice($this->details ?? [], 0, 2)).' Request a quote from DLK in Abuja.'));
    }
}
