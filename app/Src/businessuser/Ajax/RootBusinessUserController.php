<?php
/* Controller Root<BusinessUser>Controller - Ajax API Exposition
** Version 2024-05-20 05:45:17
** Copyright NecxTec - All rights reserved
*/

namespace App\Src\security\businessuser\Ajax;

use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\App;

use App\Core\XUser;
use App\Core\ApiCore;
use App\Src\security\businessuser\Service\RootBusinessUserService;


class RootBusinessUserController extends ApiCore
{
	//::::::::::::::::::::::::::::::::::::::::::::


	public const DOMAIN_ID  = 10000000;
	public const SERVICE_ID = 10001000;
	public const ENTITY_ID  = 10001001;

	public const DOMAIN     = 'security';
	public const SERVICE    = 'businessuser';
	public const ENTITY     = 'BusinessUser';
	public const COMPONENET = 'O';

	protected $targetService;

	public function __construct(RootBusinessUserService $targetService)
	{
		//......................................................

		$this->targetService = $targetService;
	}






	//----------------------------------------------
	// ::::: SubResource <BusinessRight>
	//----------------------------------------------



	public function fco_getBusinessRight(Request $request, $rootId, $id)
	{
		//...............................................................................
		return $this->fc_ajax(XUser::RIGHT_VIEW, function () use ($request, $rootId, $id) {

			$svc = $this->targetService;
			$res = $svc->fso_getBusinessRight($rootId, $id);

			return $res;
		});
	} //fc_getBusinessRight


	public function fco_createBusinessRight(Request $request, $rootId)
	{
		//.............................................................
		return $this->fc_ajax(XUser::RIGHT_MANAGE, function () use ($request, $rootId) {

			$item = [];
			$_item = $request->input('item');
			if ($_item) $item = json_decode($_item, true);

			$svc = $this->targetService;
			$res = $svc->fso_createBusinessRight($rootId, $item);

			return $res;
		});
	} //fc_createBusinessRight


	public function fco_updateBusinessRight(Request $request, $rootId, $id)
	{
		//.............................................................
		return $this->fc_ajax(XUser::RIGHT_MANAGE, function () use ($request, $rootId, $id) {

			$item = [];
			$_item = $request->input('item');
			if ($_item) $item = json_decode($_item, true);

			$svc = $this->targetService;
			$res = $svc->fso_updateBusinessRight($rootId, $id, $item);

			return $res;
		});
	} //fc_updateBusinessRight




	//----------------------------------------------
	// ::::: SubResource <UserSuspension>
	//----------------------------------------------



	public function fco_getUserSuspension(Request $request, $rootId, $id)
	{
		//...............................................................................
		return $this->fc_ajax(XUser::RIGHT_VIEW, function () use ($request, $rootId, $id) {

			$svc = $this->targetService;
			$res = $svc->fso_getUserSuspension($rootId, $id);

			return $res;
		});
	} //fc_getUserSuspension


	public function fco_listUserSuspension(Request $request, $rootId)
	{
		//.............................................................
		return $this->fc_ajax(XUser::RIGHT_VIEW, function () use ($request, $rootId) {


			$svc = $this->targetService;
			$res = $svc->fso_listUserSuspension($rootId);

			return $res;
		});
	} //fc_getUserSuspension


	public function fco_createUserSuspension(Request $request, $rootId)
	{
		//.............................................................
		return $this->fc_ajax(XUser::RIGHT_MANAGE, function () use ($request, $rootId) {

			$item = [];
			$_item = $request->input('item');
			if ($_item) $item = json_decode($_item, true);

			$svc = $this->targetService;
			$res = $svc->fso_createUserSuspension($rootId, $item);

			return $res;
		});
	} //fc_createUserSuspension



	//----------------------------------------------
	// ::::: SubResource <UserActivation>
	//----------------------------------------------



	public function fco_getUserActivation(Request $request, $rootId, $id)
	{
		//...............................................................................
		return $this->fc_ajax(XUser::RIGHT_VIEW, function () use ($request, $rootId, $id) {

			$svc = $this->targetService;
			$res = $svc->fso_getUserActivation($rootId, $id);

			return $res;
		});
	} //fc_getUserActivation


	public function fco_listUserActivation(Request $request, $rootId)
	{
		//.............................................................
		return $this->fc_ajax(XUser::RIGHT_VIEW, function () use ($request, $rootId) {


			$svc = $this->targetService;
			$res = $svc->fso_listUserActivation($rootId);

			return $res;
		});
	} //fc_getUserActivation


	public function fco_createUserActivation(Request $request, $rootId)
	{
		//.............................................................
		return $this->fc_ajax(XUser::RIGHT_MANAGE, function () use ($request, $rootId) {

			$item = [];
			$_item = $request->input('item');
			if ($_item) $item = json_decode($_item, true);

			$svc = $this->targetService;
			$res = $svc->fso_createUserActivation($rootId, $item);

			return $res;
		});
	} //fc_createUserActivation



	//----------------------------------------------
	// ::::: SubResource <PasswordChangeAdmin>
	//----------------------------------------------



	public function fco_getPasswordChangeAdmin(Request $request, $rootId, $id)
	{
		//...............................................................................
		return $this->fc_ajax(XUser::RIGHT_VIEW, function () use ($request, $rootId, $id) {

			$svc = $this->targetService;
			$res = $svc->fso_getPasswordChangeAdmin($rootId, $id);

			return $res;
		});
	} //fc_getPasswordChangeAdmin


	public function fco_listPasswordChangeAdmin(Request $request, $rootId)
	{
		//.............................................................
		return $this->fc_ajax(XUser::RIGHT_VIEW, function () use ($request, $rootId) {


			$svc = $this->targetService;
			$res = $svc->fso_listPasswordChangeAdmin($rootId);

			return $res;
		});
	} //fc_getPasswordChangeAdmin


	public function fco_createPasswordChangeAdmin(Request $request, $rootId)
	{
		//.............................................................
		return $this->fc_ajax(XUser::RIGHT_MANAGE, function () use ($request, $rootId) {

			$item = [];
			$_item = $request->input('item');
			if ($_item) $item = json_decode($_item, true);

			$svc = $this->targetService;
			$res = $svc->fso_createPasswordChangeAdmin($rootId, $item);

			return $res;
		});
	} //fc_createPasswordChangeAdmin



	//----------------------------------------------
	// ::::: SubResource <PasswordChangeSelf>
	//----------------------------------------------



	public function fco_getPasswordChangeSelf(Request $request, $rootId, $id)
	{
		//...............................................................................
		return $this->fc_ajax(XUser::RIGHT_VIEW, function () use ($request, $rootId, $id) {

			$svc = $this->targetService;
			$res = $svc->fso_getPasswordChangeSelf($rootId, $id);

			return $res;
		});
	} //fc_getPasswordChangeSelf


	public function fco_listPasswordChangeSelf(Request $request, $rootId)
	{
		//.............................................................
		return $this->fc_ajax(XUser::RIGHT_VIEW, function () use ($request, $rootId) {


			$svc = $this->targetService;
			$res = $svc->fso_listPasswordChangeSelf($rootId);

			return $res;
		});
	} //fc_getPasswordChangeSelf


	public function fco_createPasswordChangeSelf(Request $request, $rootId)
	{
		//.............................................................
		return $this->fc_ajax(XUser::RIGHT_MANAGE, function () use ($request, $rootId) {

			$item = [];
			$_item = $request->input('item');
			if ($_item) $item = json_decode($_item, true);

			$svc = $this->targetService;
			$res = $svc->fso_createPasswordChangeSelf($rootId, $item);

			return $res;
		});
	} //fc_createPasswordChangeSelf



}// EndOfClass <RootBusinessUserController>
