<?php

use App\Http\Controllers\HomePageContoller;
use Illuminate\Support\Facades\Route;

Route::get('/', HomePageContoller::class);