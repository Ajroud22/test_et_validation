<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class GeneratedDocument extends Model
{
    use HasFactory, SoftDeletes;

    protected $primaryKey = 'genId'; // Matches migration: id('genId')

    protected $fillable = [
        'template_id',  // FK → documents.docId
        'user_id',      // user who owns this generated doc
        'variables',    // JSON: user input
        'content',      // final text with replaced variables
        'createdBy',
        'updatedBy',
        'deletedBy',
    ];

    protected $casts = [
        'variables' => 'array',
    ];

    // → link to the original template
    public function template(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Document::class, 'template_id', 'docId');
    }

    // → link to the user who owns it
    public function user(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id', 'userId');    }
}
