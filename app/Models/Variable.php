<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Variable extends Model
{
    use HasFactory;

    protected $primaryKey = 'varId';

    protected $fillable = ['varKey', 'varDescription', 'variableType'];

    public function documents()
    {
        return $this->belongsToMany(
            Document::class,
            'document_variable',
            'varId',
            'docId'
        );
    }
}
