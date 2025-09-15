<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class task extends Model
{   
    use HasFactory;
    protected $table = 'tasks';
    protected $fillable = [
        'name',
        'description',
        'category_id',
        'priority',
        'status',
        'due_date',
        'reminder_at',
        'estimated_cost',
        'actual_cost',
    ];

    protected $casts = [
        'due_date'     => 'datetime',
        'reminder_at'  => 'datetime',
        'estimated_cost' => 'decimal:2',
        'actual_cost'   => 'decimal:2',
    ];

     public function categories()
    {
        return $this->belongsTo(Categories::class);
    }   
}
