<?php

namespace App\Filament\Resources;

use App\Filament\Resources\OrderResource\Pages;
use App\Filament\Resources\OrderResource\RelationManagers;
use App\Filament\Resources\OrderResource\RelationManagers\AddressRelationManager;
use App\Filament\Resources\OrderResource\Widgets\OrderState;
use App\Models\Order;
use App\Models\Product;
use Filament\Forms;
use Filament\Forms\Components\Group;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Section;
use Filament\Forms\Form;
use Filament\Forms\Get;
use Filament\Forms\Set;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;
use Illuminate\Support\Number;

class OrderResource extends Resource
{
    protected static ?string $model = Order::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Group::make()->schema([
                    Section::make('Order Information')->schema([
                        Forms\Components\Select::make('user_id')->required()->searchable()->preload()
                            ->relationship('user', 'name'),

                        Forms\Components\Select::make('payment_method')->required()
                            ->options(Order::$payment_method),

                        Forms\Components\Select::make('payment_status')->required()
                            ->default('pending')
                            ->options(Order::$payment_status),

                        Forms\Components\ToggleButtons::make('status')->required()->inline()
                            ->default('new')
                            ->options(collect(Order::$status)->mapWithKeys(fn($item) => [$item => ucfirst($item)])->toArray())
                            ->colors(['new' => 'info', 'processing' => 'warning', 'shipped' => 'success', 'delivered' => 'success', 'canceled' => 'danger'])
                            ->icons([
                                'new' => 'heroicon-m-sparkles',
                                'processing' => 'heroicon-m-arrow-path',
                                'shipped' => 'heroicon-m-truck',
                                'delivered' => 'heroicon-m-check-badge',
                                'canceled' => 'heroicon-m-x-circle'
                            ]),

                        Forms\Components\Select::make('currency')->required()->default('inr')
                            ->options([
                                'inr' => 'INR',
                                'usd' => 'USD',
                                'eur' => 'EUR',
                                'gbp' => 'GBP',
                            ]),

                        Forms\Components\Select::make('shipping_method')
                            ->options([
                                'fedex' => 'FedEx',
                                'ups' => 'UPS',
                                'dhl' => 'DHL',
                                'usps' => 'USPS',
                            ]),

                        Forms\Components\Textarea::make('notes')->columnSpanFull(),
                    ])->columns(3),

                    Section::make('Order Items')->schema([
                        Repeater::make('items')->relationship()->columns(12)->schema([
                            Forms\Components\Select::make('product_id')->required()->searchable()->preload()
                                ->distinct()->reactive()->disableOptionsWhenSelectedInSiblingRepeaterItems()
                                ->afterStateUpdated(fn($state, Set $set) => $set('unit_amount', Product::find($state)?->price ?? 0))
                                ->afterStateUpdated(fn($state, Set $set) => $set('total_amount', Product::find($state)?->price ?? 0))
                                ->relationship('product', 'name')->columnSpan(4),

                            Forms\Components\TextInput::make('quantity')->numeric()->required()->default(1)
                                ->minValue(1)->columnSpan(2)->reactive()
                                ->afterStateUpdated(fn($state, Set $set, Get $get) => $set('total_amount', $state * $get('unit_amount'))),

                            Forms\Components\TextInput::make('unit_amount')->numeric()->required()->dehydrated()->disabled()->columnSpan(3),

                            Forms\Components\TextInput::make('total_amount')->numeric()->required()->dehydrated()->columnSpan(3),
                        ]),

                        Forms\Components\Placeholder::make('grand_total_placeholder')->label('Grand Total')
                            ->content(function (Get $get, Set $set) {
                                $total = 0;

                                if ((!$repeaters = $get('items'))) {
                                    return $total;
                                }

                                foreach ($repeaters as $key => $repeater) {
                                    $total += $get("items.{$key}.total_amount");
                                }

                                $set('grand_total', $total);

                                return Number::currency($total, 'EG');
                            }),

                        Forms\Components\Hidden::make('grand_total')->default(0),
                    ])
                ])->columnSpanFull(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('user.name')->label('Customer')->searchable()->sortable(),
                Tables\Columns\TextColumn::make('grand_total')->numeric()->sortable()->money('$'),
                Tables\Columns\TextColumn::make('payment_method')->searchable()->sortable(),
                Tables\Columns\TextColumn::make('payment_status')->searchable()->sortable(),
                Tables\Columns\TextColumn::make('currency')->searchable()->sortable(),
                Tables\Columns\TextColumn::make('shipping_method')->searchable()->sortable(),

                Tables\Columns\SelectColumn::make('status')->sortable()->searchable()
                    ->options(collect(Order::$status)->mapWithKeys(fn($item) => [$item => ucfirst($item)])->toArray()),

                Tables\Columns\TextColumn::make('created_at')->dateTime()->sortable()->toggleable(isToggledHiddenByDefault: true),
                Tables\Columns\TextColumn::make('updated_at')->dateTime()->sortable()->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                //
            ])
            ->actions([
                Tables\Actions\ActionGroup::make([
                    Tables\Actions\ViewAction::make(),
                    Tables\Actions\EditAction::make(),
                    Tables\Actions\DeleteAction::make(),
                ])
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            AddressRelationManager::class,
        ];
    }

    public static function getWidgets(): array
    {
        return [
            OrderState::class,
        ];
    }

    public static function getNavigationBadge(): ?string
    {
        return static::getModel()::count();
    }

    public static function getNavigationBadgeColor(): string|array|null
    {
        return static::getModel()::count() > 10 ? 'success' : 'danger';
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListOrders::route('/'),
            'create' => Pages\CreateOrder::route('/create'),
            'view' => Pages\ViewOrder::route('/{record}'),
            'edit' => Pages\EditOrder::route('/{record}/edit'),
        ];
    }
}
