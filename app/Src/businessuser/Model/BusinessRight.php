<?php
/* Model <BusinessRight> - Database Access
** Version 2024-05-13 07:11:19
** Copyright NecxTec - All rights reserved 
*/
namespace App\Src\security\businessuser\Model;
 
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class BusinessRight extends Model
{
    //use SoftDeletes;

    public const DOMAIN_ID  = 10000000;
    public const SERVICE_ID = 10001000;
    public const ENTITY_ID  = 10001003;

    public const DOMAIN     = 'security';
    public const SERVICE    = 'businessuser';
    public const ENTITY     = 'BusinessRight';
    public const COMPONENT  = 'M';

    /** The table associated with the model.
     ** @var string 
     */
    protected $table = 'user_right';
}