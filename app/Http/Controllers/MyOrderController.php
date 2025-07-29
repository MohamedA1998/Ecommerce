<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MyOrderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return inertia('MyOrder/Index');
    }


    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return inertia('MyOrder/Show');
    }
}
