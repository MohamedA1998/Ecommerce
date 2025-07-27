<?php

namespace App\Filament\Resources\OrderResource\Widgets;

use App\Models\Order;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;
use Illuminate\Support\Number;

class OrderState extends BaseWidget
{

    protected function getStats(): array
    {
        $order = Order::all();
        
        return [
            Stat::make('New Orders', $order->where('status', 'new')->count()),
            Stat::make('Order Processing', $order->where('status', 'processing')->count()),
            Stat::make('Order Shipped', $order->where('status', 'shipped')->count()),
            Stat::make('Average Price', Number::currency($order->avg(fn($item) => $item->grand_total))),
        ];
    }
}
