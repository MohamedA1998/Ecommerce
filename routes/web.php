<?php

use App\Http\Controllers\CartController;
use App\Http\Controllers\CategoriesController;
use App\Http\Controllers\HomePageContoller;
use App\Http\Controllers\MyOrderController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;





Route::get('/', HomePageContoller::class)->name('home');
Route::resource('categories', CategoriesController::class)->only('index', 'show');
Route::resource('products', ProductController::class);
Route::resource('product.order', OrderController::class);
Route::resource('cart', CartController::class)->middleware('auth');

Route::resource('my-order', MyOrderController::class)
    ->only('index', 'show')
    ->middleware('auth');
