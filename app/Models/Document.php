<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Document extends Model

{
    use HasFactory;  // Add this line

    protected $primaryKey = 'docId';

    protected $fillable = [
        'docName', 'uploadDate', 'isValidated', 'isActivated',
        'updatedBy', 'createdBy', 'deletedBy',
        'userId', 'companyId', 'typeId', 'langId', 'content',
        'file_path', 'original_filename', 'file_size', 'mime_type', 'extracted_variables', 'variable_assignments'
    ];

    protected $casts = [
        'extracted_variables' => 'array',
        'variable_assignments' => 'array',
        'uploadDate' => 'date',
        'isValidated' => 'boolean',
        'isActivated' => 'boolean',
    ];

    public function user(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(User::class, 'userId');
    }

    public function company(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Company::class, 'companyId');
    }

    public function type(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Type::class, 'typeId');
    }

    public function langue(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Language::class, 'langId');
    }

    public function variables(): \Illuminate\Database\Eloquent\Relations\BelongsToMany
    {
        return $this->belongsToMany(
            Variable::class,
            'document_variable',
            'docId',     // This model's FK
            'varId'      // Related model's FK
        );
    }
}
