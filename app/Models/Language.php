<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Language extends Model
{
    use HasFactory;  // Add this line

    protected $primaryKey = 'langId';

    protected $fillable = ['langName'];

    public function documents() {
        return $this->hasMany(Document::class, 'langId');
    }
}
