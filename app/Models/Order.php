<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    public static array $status = ['new', 'processing', 'shipped', 'delivered', 'canceled'];
    public static array $statusColor = ['new' => 'info', 'processing' => 'warning', 'shipped' => 'success', 'delivered' => 'success', 'canceled' => 'danger'];
    public static array $statusIcon = [
        'new' => 'heroicon-m-sparkles',
        'processing' => 'heroicon-m-arrow-path',
        'shipped' => 'heroicon-m-truck',
        'delivered' => 'heroicon-m-check-badge',
        'canceled' => 'heroicon-m-x-circle'
    ];
    public static array $payment_method = ['stripe' => 'Stripe', 'cod' => 'Cach on Delivery'];
    public static array $payment_status = ['pending' => 'Pending', 'paid' => 'Paid', 'failed' => 'Failed'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function address()
    {
        return $this->hasOne(Address::class);
    }
}
