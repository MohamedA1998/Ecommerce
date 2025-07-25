<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Query\Builder as QueryBuilder;

class Category extends Model
{
    /** @use HasFactory<\Database\Factories\CategoryFactory> */
    use HasFactory;

    public function products()
    {
        return $this->hasMany(Product::class);
    }

    public function scopeMostProductOrdered(Builder|QueryBuilder $query)
    {
        return $query->with([
            'products' => fn($query) => $query->withCount('items')->orderBy('items_count', 'desc')
        ]);
    }
}
