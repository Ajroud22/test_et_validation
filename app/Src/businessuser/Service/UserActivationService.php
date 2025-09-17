<?php
/* Service <UserActivationService> - Application Logic & Services Implementation
** Version 2024-05-13 07:11:19
** Copyright NecxTec - All rights reserved
*/

namespace App\Src\security\businessuser\Service;

use App\Core\XUser;
use App\Core\ServiceCore;
use App\Src\security\businessuser\Model\BusinessUser;
use App\Src\security\businessuser\Model\UserActivation;
use Illuminate\Support\Facades\Auth;

class UserActivationService extends ServiceCore
{
        //:::::::::::::::::::::::::::::::::::::::


        public const DOMAIN_ID  = 10000000;
        public const SERVICE_ID = 10001000;
        public const ENTITY_ID  = 10001005;

        public const DOMAIN     = 'security';
        public const SERVICE    = 'businessuser';
        public const ENTITY     = 'UserActivation';
        public const TABLE      = 'apc_user_activate';
        public const COMPONENET = 'S';



        // Service Get UserActivation
        public function fs_get($id)
        {
                //...................................................

                $query = UserActivation::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);

                // Complete model data
                $query->select(
                        'id',
                        'note'

                )

                        ->where('id', $id)
                ;


                $sv_obj = $query->first();



                if (!$sv_obj) {
                        $msg = $this->fsv_lang('get_ko', ['entity' => 'UserActivation', 'id' => $id]);
                        //$this->f_audit_read(  $id,  0); // Audit Read Fail
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                }

                $sv_res = $sv_obj->toArray();

                //$this->f_audit_read(  $id,  1); // Audit Read Success  

                $msg = $this->fsv_lang('get_ok', ['entity' => 'UserActivation']);
                return $this->fsv_success('get_success', $msg, $sv_res, $query);
        } // fs_get




        // Define Create model ALLOWED data
        public function fs_data_create()
        {
                //......................................................................

                return   [
                        'user_id'                        => 'required|integer'

                ];
        }


        // Service Create UserActivation
        public function fs_create($sv_data, $sv_user)
        {
                //...................................................

                $userId = $sv_data['user_id'];


                //         $query = BusinessUser::query();
                //         if($this->org_id != null) $query->where( 'org_id', $this->org_id );

                //        $query->select('id', 'org_id', 'state', 'suspended_at');
                //         $sv_user = $query->where('id', $userId)->first();
                if (!$sv_user) {
                        $msg = $this->fsv_lang('user_activate_ko', ['entity' => 'BusinessUser', 'id' => $userId]);
                        // $this->f_audit_create($userId,  0); // Audit Update Fail
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ /* $query */ "");
                }


                if ($sv_user->username == XUser::USER_MASTER)
                        return $this->fsv_error('operation_refused', 'Suspend not authorized', null,  /* $query */ "");

                if ($sv_user->username != XUser::USER_MASTER && $sv_user->username == XUser::USER_SUPER_ADMIN)
                        return $this->fsv_error('operation_refused', 'Superadmin suspend not authorized', null,  /* $query */ "");


                // on save user avec nouveau state
                // Audit fait sur sub resource
                $sv_user->suspended_at = null;
                $sv_user->state = XUser::USER_STATE_ACTIVE;
                $sv_user->save();

                //$user_res = $sv_user->toArray();

                // $this->f_audit_create(  $userId,  1 ); // Audit Update Fail
                // $msg = $this->fsv_lang('user_activate_ok', ['entity' => 'BusinessUser']);
                // return $this->fsv_success( 'user_activate_success', $msg, $sv_res  , $query ); 





                // //===== UserActivation Sub-Resource 

                // // map service data to model ALLOWED data
                // $sv_rules  = $this->fs_data_create();

                // // validation & get safe data (Exception if validation error)
                // $safe_data = $this->fsv_validate($sv_data, $sv_rules);

                // // Attach to org_id
                // if ($this->org_id != null)       $safe_data['org_id'] = $this->org_id;
                // if ($this->role_id == XUser::ROLE_GLOBAL_ADMIN)     $safe_data['org_id'] =  $sv_user->org_id;

                // $safe_data['created_at'] = $this->fnow();
                // $safe_data['created_by'] = Auth::user()->id;


                // UserActivation::unguard();
                // $sv_obj = UserActivation::create($safe_data);
                // UserActivation::reguard();

                // $sv_res = $sv_obj->toArray();

                // $this->f_audit_create($sv_obj->id,  1, 0, $safe_data['org_id']); // Audit Create Success {"cfg":"CUD","C":1,"U":1,"D":1}
                //$this->f_search_create( $sv_obj->id, "name" ); // OFF Search index for create 

                $msg = $this->fsv_lang('create_ok', ['entity' => 'UserActivation']);
                return $this->fsv_success('create_success', $msg /* , $query */);
        } //fs_create





        // Define List ALLOWED filters
        public function fs_filter_list()
        {
                //......................................................................

                return   [];
        } //fs_filter_list


        // Service List UserActivation
        public function fs_list($filter_data = null)
        {
                //............................................................

                $query = UserActivation::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);

                $query->select(
                        'id',
                        'note'

                );


                // Manage filter
                if ($filter_data) {
                        $filter_rules  = $this->fs_filter_list();
                        $safe_filter = $this->fsv_validate($filter_data, $filter_rules);
                }


                $sv_res = $query->get();


                //$this->f_audit_list(  1); // Audit List Success  

                $msg = $this->fsv_lang('list_ok', ['entity' => 'UserActivation']);
                return $this->fsv_success('list_success', $msg, $sv_res, $query);

                return $dt;
        } //fs_list




        // Define DataTable ALLOWED filters
        public function fs_filter_datatable()
        {
                //......................................................................

                return   [];
        }

        // Service DataTables UserActivation
        public function fs_datatable($dt_params, $filter = null)
        {
                //............................................................

                $query = UserActivation::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);

                $query->select(
                        'id',
                        'note'

                );

                // Manage filter
                // . . . 

                $colsToSearch = ['name', 'email'];


                $dt = $this->fsv_dt_core($query, $dt_params, $colsToSearch);


                //$this->f_audit_list(  1); // Audit List Success  


                return $dt;
        } //fs_datatable


}
