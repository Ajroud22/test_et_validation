<?php
/* Controller <PasswordChangeAdmin>Controller - Ajax API Exposition
** Version 2024-05-18 10:00:02
** Copyright NecxTec - All rights reserved
*/

namespace App\Src\security\businessuser\Ajax;

use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\App;

use App\Core\ApiCore;
use App\Src\security\businessuser\Service\PasswordChangeAdminService;



class PasswordChangeAdminController extends ApiCore
{
        //::::::::::::::::::::::::::::::::::::::::::::

        public const DOMAIN_ID  = 10000000;
        public const SERVICE_ID = 10001000;
        public const ENTITY_ID  = 10001006;

        public const DOMAIN     = 'security';
        public const SERVICE    = 'businessuser';
        public const ENTITY     = 'PasswordChangeAdmin';
        public const COMPONENET = 'C';

        protected $targetService;

        public function __construct(PasswordChangeAdminService $targetService)
        {
                //......................................................

                $this->targetService = $targetService;
        }
}
