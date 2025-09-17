<?php
/* Model <PasswordChangeSelf> - Database Access
** Version 2024-05-13 07:11:19
** Copyright NecxTec - All rights reserved 
*/
namespace App\Src\security\businessuser\Model;
 
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class PasswordChangeSelf extends Model
{
    //use SoftDeletes;
    public $timestamps = false;

    public const DOMAIN_ID  = 10000000;
    public const SERVICE_ID = 10001000;
    public const ENTITY_ID  = 10001007;

    public const DOMAIN     = 'security';
    public const SERVICE    = 'businessuser';
    public const ENTITY     = 'PasswordChangeSelf';
    public const COMPONENT  = 'M';

    /** The table associated with the model.
     ** @var string 
     */
    protected $table = 'apc_password_change_self';
}