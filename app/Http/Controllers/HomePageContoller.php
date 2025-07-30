<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HomePageContoller extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {
        $categories = \App\Models\Category::active()->latest('id')->limit(4)->get();
        $brands = \App\Models\Brand::active()->latest('id')->limit(4)->get();

        return inertia('Home', [
            'categories' => $categories,
            'brands' => $brands
        ]);
    }
}
