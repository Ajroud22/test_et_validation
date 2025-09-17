<?php
namespace App\Core;


class XUser {
//::::::::::::::::::::::::::::::::::::::::::::::::::::

    public const ROLE_GLOBAL_ADMIN          = 1;
    
    public const ROLE_BUSINESS_ADMIN        = 10;
    public const ROLE_BUSINESS_USER         = 11;
    public const ROLE_BUSINESS_MEDICAL      = 12;
    
    public const ROLE_PRO_ADMIN             = 20;
    public const ROLE_PRO_USER              = 21;

    public const ROLE_COMPANY_ADMIN         = 30;
    public const ROLE_COMPANY_USER          = 31;

    public const ROLE_BROKER_ADMIN          = 40;
    public const ROLE_BROKER_USER           = 41;

    public const ROLE_ENTERPRISE_ADMIN      = 50;
    public const ROLE_ENTERPRISE_USER       = 51;

    public const ROLE_INSURED_INDIVIDUAL    = 61;
    public const ROLE_INSURED_GROUP         = 62;


    public const ROLE_BASE_INSURANCE_ADMIN  = 70;
    public const ROLE_BASE_INSURANCE_USER   = 71;

    public const RIGHT_VIEW         = 'V';
    public const RIGHT_MANAGE       = 'M';
    public const RIGHT_CAN_ALL      = '*';



    public const USER_STATE_ACTIVE      = 1;
    public const USER_STATE_SUSPENDED   = 2;



    // Global static users
    public const USER_MASTER = 'UAM';
    public const USER_SUPER_ADMIN = 'superadmin';


    // Errors User Management 
    public const ERR_USER_AUTHENTICATION    = 'error_user_authn';
    public const ERR_USER_AUTHORIZATION     = 'error_user_authz';



}//Class
