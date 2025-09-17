<?php
/* Controller <BusinessUser>Controller - Ajax API Exposition
** Version 2024-05-18 10:00:02
** Copyright NecxTec - All rights reserved
*/

namespace App\Src\security\businessuser\Ajax;

use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\App;

use App\Core\ApiCore;
use App\Src\security\businessuser\Service\BusinessUserService;



class BusinessUserController extends ApiCore
{
  //::::::::::::::::::::::::::::::::::::::::::::

  public const DOMAIN_ID  = 10000000;
  public const SERVICE_ID = 10001000;
  public const ENTITY_ID  = 10001001;

  public const DOMAIN     = 'security';
  public const SERVICE    = 'businessuser';
  public const ENTITY     = 'BusinessUser';
  public const COMPONENET = 'C';

  protected $targetService;

  public function __construct(BusinessUserService $targetService)
  {
    //......................................................

    $this->targetService = $targetService;
  }

  public function fnc_get_rights(Request $request, string $id)
  {
    //...............................................

    $svc = $this->targetService;
    $svc->checkUser($request);

    $res = $svc->fs_get_rights($id);

    // check errors ?
    // . . . 

    return  $res;
  }

  public function fnc_update_rights(Request $request, string $id)
  {
    //...............................................

    $svc = $this->targetService;
    $svc->checkUser($request);

    $res = $svc->fs_update_rights($id, $request->all());

    // check errors ?
    // . . . 

    return $res;
  } // fct_update

  public function fnc_lang(Request $request, string $username)
  {
    //...............................................

    $svc = $this->targetService;


    // get create data & rule
    $data_rules = $svc->fs_data_update_lang();

    // Extract data from request and validate
    //$data =  $request->validate( $data_rules );

    $data = $this->fc_ajax_validate($request, $data_rules);


    if (!$data['has_error']) {
      return $svc->fs_update_lang($username, $data['data']);
    } else {
      return response()->json($data['data'], 422);
    }
  } // fct_update_lang

  public function fnc_list_root(Request $request)
  {
    //...............................................

    return $this->getPaginatedDataRoot($request);
  } // fct_list

  public function getPaginatedDataRoot(Request $request)
  {
    //...............................................

    $svc = $this->targetService;
    $svc->checkUser($request);

    $dt_params = $this->getPaginationParams($request);
    $res = $svc->fs_paginatedDataRoot($dt_params);


    return $res;
  } // fct_list

}
