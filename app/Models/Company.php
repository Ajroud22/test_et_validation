<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Company extends Model
{
    use HasFactory;

    protected $primaryKey = 'companyId';

    protected $fillable = ['companyName', 'companyDescription'];

    public function documents() {
        return $this->hasMany(Document::class, 'companyId');
    }
    protected $table = 'companies';  // or whatever your actual table name is

}
