<?php
/* Service Root<BusinessUser>Service - Application Orchestration
** Version 2024-05-20 05:49:52
** Copyright NecxTec - All rights reserved
*/
namespace App\Src\security\businessuser\Service;

use App\Core\XUser;
use App\Core\ServiceCore;
use App\Src\security\businessuser\Service\BusinessUserService;
use App\Src\security\businessuser\Model\BusinessUser;

use App\Src\security\businessuser\Service\BusinessRightService;
use App\Src\security\businessuser\Service\UserSuspensionService;
use App\Src\security\businessuser\Service\UserActivationService;
use App\Src\security\businessuser\Service\PasswordChangeAdminService;
use App\Src\security\businessuser\Service\PasswordChangeSelfService;


class RootBusinessUserService extends ServiceCore {
//::::::::::::::::::::::::::::::::::::::::::::

    public const DOMAIN_ID  = 10000000;
    public const SERVICE_ID = 10001000;
    public const ENTITY_ID  = 10001001;

    public const DOMAIN     = 'security';
    public const SERVICE    = 'businessuser';
    public const ENTITY     = 'BusinessUser';
    public const COMPONENET = 'O';




		

		//----------------------------------------------
		// ===== SubResource <BusinessRight>
		//----------------------------------------------
		

		// Get onee child by childId
		public function fso_getBusinessRight( $rootId, $id ){
		//.............................................................

				$sv = new 	BusinessRightService();
				$sv->fs_scope( $this->front_type_id, $this->user_id, XUser::RIGHT_VIEW );

				$res = $sv->fsv_get( $id );
					
				return $res;
			}//fc_getBusinessRight


		public function fso_createBusinessRight( $rootId, $item=[] ){
		//.............................................................

				$sv = new 	BusinessRightService();
				$sv->fs_scope( $this->front_type_id, $this->user_id, XUser::RIGHT_MANAGE );

				$item['user_id'] = $rootId;

				// Validate & Safe data (Exception if validation error)
				$sv_rules  = $sv->fsv_data_create();
				$safe_data = $sv->fsv_validate( $item, $sv_rules );

				$res = $sv->fsv_create( $safe_data );

				return $res;
			}//fc_createBusinessRight


		public function fso_updateBusinessRight( $rootId, $id, $item ){
		//.............................................................

				$sv = new 	BusinessRightService();
				$sv->fs_scope( $this->front_type_id, $this->user_id, XUser::RIGHT_MANAGE );

				// Validate & Safe data (Exception if validation error)
				$sv_rules  = $sv->fsv_data_update();
				$safe_data = $sv->fsv_validate( $item, $sv_rules );
				$res = $sv->fsv_update( $safe_data );

				return $res;
			}//fc_updateBusinessRight


		

		//----------------------------------------------
		// ===== SubResource <UserSuspension>
		//----------------------------------------------
		

		// Get onee child by childId
		public function fso_getUserSuspension( $rootId, $id ){
		//.............................................................

				$sv = new 	UserSuspensionService();
				$sv->fs_scope( $this->front_type_id, $this->user_id, XUser::RIGHT_VIEW );

				$res = $sv->fsv_get( $id );
					
				return $res;
			}//fc_getUserSuspension


		public function fso_listUserSuspension( $rootId, $filter ){
		//.............................................................

				$sv = new 	UserSuspensionService();
				$sv->fs_scope( $this->front_type_id, $this->user_id, XUser::RIGHT_VIEW );
					
				$res = $sv->fsv_list( $id, ['parent_id' => $rootId] );
				
				return $res;
			}//fs_listUserSuspension


		public function fso_createUserSuspension( $rootId, $item=[] ){
		//.............................................................

				$sv = new 	UserSuspensionService();
				$sv->fs_scope( $this->front_type_id, $this->user_id, XUser::RIGHT_MANAGE );

				$item['user_id'] = $rootId;

				// Validate & Safe data (Exception if validation error)
				$sv_rules  = $sv->fsv_data_create();
				$safe_data = $sv->fsv_validate( $item, $sv_rules );

				$res = $sv->fsv_create( $safe_data );

				return $res;
			}//fc_createUserSuspension

		

		//----------------------------------------------
		// ===== SubResource <UserActivation>
		//----------------------------------------------
		

		// Get onee child by childId
		public function fso_getUserActivation( $rootId, $id ){
		//.............................................................

				$sv = new 	UserActivationService();
				$sv->fs_scope( $this->front_type_id, $this->user_id, XUser::RIGHT_VIEW );

				$res = $sv->fsv_get( $id );
					
				return $res;
			}//fc_getUserActivation


		public function fso_listUserActivation( $rootId, $filter ){
		//.............................................................

				$sv = new 	UserActivationService();
				$sv->fs_scope( $this->front_type_id, $this->user_id, XUser::RIGHT_VIEW );
					
				$res = $sv->fsv_list( $id, ['parent_id' => $rootId] );
				
				return $res;
			}//fs_listUserActivation


		public function fso_createUserActivation( $rootId, $item=[] ){
		//.............................................................

				$sv = new 	UserActivationService();
				$sv->fs_scope( $this->front_type_id, $this->user_id, XUser::RIGHT_MANAGE );

				$item['user_id'] = $rootId;

				// Validate & Safe data (Exception if validation error)
				$sv_rules  = $sv->fsv_data_create();
				$safe_data = $sv->fsv_validate( $item, $sv_rules );

				$res = $sv->fsv_create( $safe_data );

				return $res;
			}//fc_createUserActivation

		

		//----------------------------------------------
		// ===== SubResource <PasswordChangeAdmin>
		//----------------------------------------------
		

		// Get onee child by childId
		public function fso_getPasswordChangeAdmin( $rootId, $id ){
		//.............................................................

				$sv = new 	PasswordChangeAdminService();
				$sv->fs_scope( $this->front_type_id, $this->user_id, XUser::RIGHT_VIEW );

				$res = $sv->fsv_get( $id );
					
				return $res;
			}//fc_getPasswordChangeAdmin


		public function fso_listPasswordChangeAdmin( $rootId, $filter ){
		//.............................................................

				$sv = new 	PasswordChangeAdminService();
				$sv->fs_scope( $this->front_type_id, $this->user_id, XUser::RIGHT_VIEW );
					
				$res = $sv->fsv_list( $id, ['parent_id' => $rootId] );
				
				return $res;
			}//fs_listPasswordChangeAdmin


		public function fso_createPasswordChangeAdmin( $rootId, $item=[] ){
		//.............................................................

				$sv = new 	PasswordChangeAdminService();
				$sv->fs_scope( $this->front_type_id, $this->user_id, XUser::RIGHT_MANAGE );

				$item['user_id'] = $rootId;

				// Validate & Safe data (Exception if validation error)
				$sv_rules  = $sv->fsv_data_create();
				$safe_data = $sv->fsv_validate( $item, $sv_rules );

				$res = $sv->fsv_create( $safe_data );

				return $res;
			}//fc_createPasswordChangeAdmin

		

		//----------------------------------------------
		// ===== SubResource <PasswordChangeSelf>
		//----------------------------------------------
		

		// Get onee child by childId
		public function fso_getPasswordChangeSelf( $rootId, $id ){
		//.............................................................

				$sv = new 	PasswordChangeSelfService();
				$sv->fs_scope( $this->front_type_id, $this->user_id, XUser::RIGHT_VIEW );

				$res = $sv->fsv_get( $id );
					
				return $res;
			}//fc_getPasswordChangeSelf


		public function fso_listPasswordChangeSelf( $rootId, $filter ){
		//.............................................................

				$sv = new 	PasswordChangeSelfService();
				$sv->fs_scope( $this->front_type_id, $this->user_id, XUser::RIGHT_VIEW );
					
				$res = $sv->fsv_list( $id, ['parent_id' => $rootId] );
				
				return $res;
			}//fs_listPasswordChangeSelf


		public function fso_createPasswordChangeSelf( $rootId, $item=[] ){
		//.............................................................

				$sv = new 	PasswordChangeSelfService();
				$sv->fs_scope( $this->front_type_id, $this->user_id, XUser::RIGHT_MANAGE );

				$item['user_id'] = $rootId;

				// Validate & Safe data (Exception if validation error)
				$sv_rules  = $sv->fsv_data_create();
				$safe_data = $sv->fsv_validate( $item, $sv_rules );

				$res = $sv->fsv_create( $safe_data );

				return $res;
			}//fc_createPasswordChangeSelf



}// EndOfClass <RootBusinessUserService>

