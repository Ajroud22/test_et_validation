<?php
/* Model <BusinessUser> - Database Access
** Version 2024-05-13 07:11:19
** Copyright NecxTec - All rights reserved 
*/

namespace App\Src\security\businessuser\Model;

use App\Models\UserPermissions;
use App\Src\organization\entity\Model\BusinessEntity;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class BusinessUser extends Model
{
    //use SoftDeletes;

    public const DOMAIN_ID  = 10000000;
    public const SERVICE_ID = 10001000;
    public const ENTITY_ID  = 10001001;

    public const DOMAIN     = 'security';
    public const SERVICE    = 'businessuser';
    public const ENTITY     = 'BusinessUser';
    public const COMPONENT  = 'M';

    /** The table associated with the model.
     ** @var string 
     */
    protected $table = 'users';

    protected $fillable = [
        'name',
        'email',
        'username',
        'role_id',
        'org_id',
        'created_at',
        'updated_at',
        'deleted_at'
    ];


    public function businessRole()
    {
        return $this->belongsTo(BusinessRole::class, 'role_id');
    }


    public function entity()
    {
        return $this->belongsTo(BusinessEntity::class, 'org_id');
    }

    public function permissions()
    {
        return $this->hasMany(UserPermissions::class, 'user_id');
    }
}
