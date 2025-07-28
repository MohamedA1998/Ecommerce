<?php

namespace App\Filament\Widgets;

use App\Filament\Resources\OrderResource;
use App\Models\Order;
use Filament\Tables;
use Filament\Tables\Actions\Action;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;

class LatestOrders extends BaseWidget
{
    protected int | string | array $columnSpan = 'full';

    protected static ?int $sort = 2;

    public function table(Table $table): Table
    {
        return $table->query(OrderResource::getEloquentQuery())
            ->defaultPaginationPageOption(5)
            ->defaultSort('created_at', 'desc')
            ->columns([
                Tables\Columns\TextColumn::make('id')->label('Order ID')->searchable(),
                Tables\Columns\TextColumn::make('user.name')->searchable(),
                Tables\Columns\TextColumn::make('grand_total')->money('USD'),
                Tables\Columns\TextColumn::make('status')->badge()->sortable()
                    ->color(fn($state) => Order::$statusColor[$state] ?? 'secondary')
                    ->icon(fn($state) => Order::$statusIcon[$state]),

                Tables\Columns\TextColumn::make('payment_method')->searchable()->sortable(),
                Tables\Columns\TextColumn::make('payment_status')->badge()->searchable()->sortable(),
                Tables\Columns\TextColumn::make('created_at')->label('Order Date')->dateTime()
            ])
            ->actions([
                Action::make('View Order')
                    ->url(fn(Order $record) => OrderResource::getUrl('view', [$record]))
                    ->icon('heroicon-o-eye'),
            ]);
    }

    
}
