<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;

class MyOrderController extends Controller
{
    public $user;

    public function __construct()
    {
        $this->user = auth('web')->user();
    }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $myOrders = $this->user->orders()->orderByDesc('created_at')->get();

        return inertia('MyOrder/Index', [
            'myOrders' => $myOrders,
        ]);
    }


    /**
     * Display the specified resource.
     */
    public function show($my_order)
    {
        $order = Order::whereUserId($this->user->id)
            ->with('address', 'items.product:id,name,price,images')
            ->findOrFail($my_order);

        return inertia('MyOrder/Show', [
            'order' => $order,
            'itemsTotalAmount' => $order->items->sum('total_amount'),
        ]);
    }
}
