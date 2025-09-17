<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Type extends Model
{
    use HasFactory;  // Add this line

    protected $primaryKey = 'typeId';

    protected $fillable = ['typeName', 'typeDescription'];

    public function documents() {
        return $this->hasMany(Document::class, 'typeId');
    }
}
