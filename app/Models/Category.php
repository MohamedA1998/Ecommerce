<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Query\Builder as QueryBuilder;
use Illuminate\Support\Str;

class Category extends Model
{
    use HasFactory;

    public function getImageAttribute($value)
    {
        if (Str::startsWith($value, ['http', 'https'])) {
            return $value;
        }

        return asset('storage/' . $value);
    }

    public function products()
    {
        return $this->hasMany(Product::class);
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeMostProductOrdered(Builder|QueryBuilder $query)
    {
        return $query->with([
            'products' => fn($query) => $query->withCount('items')->orderBy('items_count', 'desc')
        ]);
    }
}
