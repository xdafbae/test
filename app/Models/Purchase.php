<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Purchase extends Model
{
    protected $fillable = [
        'accessory_name',
        'qty_a',
        'price',
        'note',
        'status',
        'created_by_user_id',
        'qty_b',
        'validated_by_user_id',
        'validated_at',
    ];
}