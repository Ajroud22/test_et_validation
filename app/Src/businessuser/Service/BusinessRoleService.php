<?php
/* Service <BusinessRoleService> - Application Logic & Services Implementation
** Version 2024-05-10 10:02:21
** Copyright NecxTec - All rights reserved
*/

namespace App\Src\security\businessuser\Service;

use App\Core\XUser;
use App\Core\ServiceCore;
use App\Core\XApp;
use App\Src\security\businessuser\Model\BusinessRole;

class BusinessRoleService extends ServiceCore
{
        //:::::::::::::::::::::::::::::::::::::::


        public const DOMAIN_ID  = 10000000;
        public const SERVICE_ID = 10001000;
        public const ENTITY_ID  = 10001002;

        public const DOMAIN     = 'security';
        public const SERVICE    = 'businessuser';
        public const ENTITY     = 'BusinessRole';
        public const TABLE      = 'user_role';
        public const COMPONENET = 'S';



        // Service Get BusinessRole
        public function fs_get($id)
        {
                //...................................................

                $query = BusinessRole::query();
                //if($this->org_id) $query->where( 'org_id', $this->org_id );

                // Complete model data
                $query->select(
                        'id',
                        'name',
                        'desc',
                        'updated_at',
                        'updated_by'
                )

                        ->where('id', $id)
                ;


                $sv_obj = $query->first();



                if (!$sv_obj) {
                        $msg = $this->fsv_lang('get_ko', ['entity' => 'BusinessRole', 'id' => $id]);
                        //$this->f_audit_read(  $id,  0); // Audit Read Fail
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                }

                $sv_res = $sv_obj->toArray();

                //$this->f_audit_read(  $id,  1); // Audit Read Success  

                $msg = $this->fsv_lang('get_ok', ['entity' => 'BusinessRole']);
                return $this->fsv_success('get_success', $msg, $sv_res, $query);
        } // fs_get

        // Service DataTables BusinessUser
        public function fs_paginatedData($dt_params, $filter = null)
        {
                //............................................................

                $expand_org = 0;
                // Manage filter
                if ($filter != null && isset($filter['expand_org']) &&  $filter['expand_org'] == 1) {
                        $expand_org = 1;
                }

                if (!$dt_params['paginated']) {
                        $query = BusinessRole::query();
                        $roles_allowed = [];
                        switch ($this->role_id) {

                                case XUser::ROLE_GLOBAL_ADMIN:
                                        if ($this->org_id) {
                                                $roles_allowed = [
                                                        XUser::ROLE_GLOBAL_ADMIN,
                                                        XUser::ROLE_BUSINESS_ADMIN,
                                                        XUser::ROLE_BUSINESS_USER,
                                                        // XUser::ROLE_BUSINESS_MEDICAL,
                                                        // //XUser::ROLE_BUSINESS_,
                                                        // XUser::ROLE_COMPANY_ADMIN,
                                                        // XUser::ROLE_COMPANY_USER,
                                                        // XUser::ROLE_PRO_ADMIN,
                                                        // XUser::ROLE_PRO_USER,
                                                        // XUser::ROLE_BROKER_ADMIN,
                                                        // XUser::ROLE_BROKER_USER,
                                                        // XUser::ROLE_ENTERPRISE_ADMIN,
                                                        // XUser::ROLE_ENTERPRISE_USER,
                                                        // XUser::ROLE_INSURED_INDIVIDUAL,
                                                        // XUser::ROLE_INSURED_GROUP
                                                ];
                                        } else {
                                                $roles_allowed = [
                                                        XUser::ROLE_GLOBAL_ADMIN
                                                ];
                                        }

                                        break;

                                case XUser::ROLE_BUSINESS_ADMIN:
                                        $roles_allowed = [
                                                //XUser::ROLE_GLOBAL_ADMIN, 
                                                XUser::ROLE_BUSINESS_ADMIN,
                                                XUser::ROLE_BUSINESS_USER,
                                                // XUser::ROLE_BUSINESS_MEDICAL,
                                                // XUser::ROLE_COMPANY_ADMIN,
                                                // XUser::ROLE_COMPANY_USER,
                                                // XUser::ROLE_PRO_ADMIN,
                                                // XUser::ROLE_PRO_USER,
                                                // XUser::ROLE_BROKER_ADMIN,
                                                // XUser::ROLE_BROKER_USER,
                                                // XUser::ROLE_ENTERPRISE_ADMIN,
                                                // XUser::ROLE_ENTERPRISE_USER,
                                                // XUser::ROLE_INSURED_INDIVIDUAL,
                                                // XUser::ROLE_INSURED_GROUP
                                        ];
                                        break;

                                case XUser::ROLE_BUSINESS_USER:
                                        $roles_allowed = [
                                                // XUser::ROLE_GLOBAL_ADMIN, 
                                                // XUser::ROLE_BUSINESS_ADMIN, 
                                                XUser::ROLE_BUSINESS_USER,
                                                // XUser::ROLE_BUSINESS_MEDICAL,
                                                // XUser::ROLE_COMPANY_ADMIN,
                                                // XUser::ROLE_COMPANY_USER,
                                                // XUser::ROLE_PRO_ADMIN,
                                                // XUser::ROLE_PRO_USER,
                                                // XUser::ROLE_BROKER_ADMIN,
                                                // XUser::ROLE_BROKER_USER,
                                                // XUser::ROLE_ENTERPRISE_ADMIN,
                                                // XUser::ROLE_ENTERPRISE_USER,
                                                // XUser::ROLE_INSURED_INDIVIDUAL,
                                                // XUser::ROLE_INSURED_GROUP
                                        ];
                                        break;

                                case XUser::ROLE_BUSINESS_MEDICAL:
                                        $roles_allowed = [
                                                // XUser::ROLE_GLOBAL_ADMIN, 
                                                // XUser::ROLE_BUSINESS_ADMIN, 
                                                // XUser::ROLE_BUSINESS_USER,
                                                // XUser::ROLE_BUSINESS_MEDICAL,
                                                // XUser::ROLE_COMPANY_ADMIN,
                                                // XUser::ROLE_COMPANY_USER,
                                                // XUser::ROLE_PRO_ADMIN,
                                                // XUser::ROLE_PRO_USER,
                                                // XUser::ROLE_BROKER_ADMIN,
                                                // XUser::ROLE_BROKER_USER,
                                                // XUser::ROLE_ENTERPRISE_ADMIN,
                                                // XUser::ROLE_ENTERPRISE_USER,
                                                // XUser::ROLE_INSURED_INDIVIDUAL,
                                                // XUser::ROLE_INSURED_GROUP
                                        ];
                                        break;


                                case XUser::ROLE_COMPANY_ADMIN:
                                        $roles_allowed = [
                                                // XUser::ROLE_GLOBAL_ADMIN, 
                                                // XUser::ROLE_BUSINESS_ADMIN, 
                                                // XUser::ROLE_BUSINESS_USER,
                                                // XUser::ROLE_BUSINESS_MEDICAL,
                                                // XUser::ROLE_COMPANY_ADMIN,
                                                // XUser::ROLE_COMPANY_USER,
                                                // XUser::ROLE_PRO_ADMIN,
                                                // XUser::ROLE_PRO_USER,
                                                // XUser::ROLE_BROKER_ADMIN,
                                                // XUser::ROLE_BROKER_USER,
                                                // XUser::ROLE_ENTERPRISE_ADMIN,
                                                // XUser::ROLE_ENTERPRISE_USER,
                                                // XUser::ROLE_INSURED_INDIVIDUAL,
                                                // XUser::ROLE_INSURED_GROUP
                                        ];
                                        break;
                                case XUser::ROLE_COMPANY_USER:
                                        $roles_allowed = [
                                                // XUser::ROLE_GLOBAL_ADMIN, 
                                                // XUser::ROLE_BUSINESS_ADMIN, 
                                                // XUser::ROLE_BUSINESS_USER,
                                                // XUser::ROLE_BUSINESS_MEDICAL,
                                                // XUser::ROLE_COMPANY_ADMIN,
                                                // XUser::ROLE_COMPANY_USER,
                                                // XUser::ROLE_PRO_ADMIN,
                                                // XUser::ROLE_PRO_USER,
                                                // XUser::ROLE_BROKER_ADMIN,
                                                // XUser::ROLE_BROKER_USER,
                                                // XUser::ROLE_ENTERPRISE_ADMIN,
                                                // XUser::ROLE_ENTERPRISE_USER,
                                                // XUser::ROLE_INSURED_INDIVIDUAL,
                                                // XUser::ROLE_INSURED_GROUP
                                        ];
                                        break;

                                case XUser::ROLE_PRO_ADMIN:
                                        $roles_allowed = [
                                                // XUser::ROLE_GLOBAL_ADMIN, 
                                                // XUser::ROLE_BUSINESS_ADMIN, 
                                                // XUser::ROLE_BUSINESS_USER,
                                                // XUser::ROLE_BUSINESS_MEDICAL,
                                                // XUser::ROLE_COMPANY_ADMIN,
                                                // XUser::ROLE_COMPANY_USER,
                                                // XUser::ROLE_PRO_ADMIN,
                                                // XUser::ROLE_PRO_USER,
                                                // XUser::ROLE_BROKER_ADMIN,
                                                // XUser::ROLE_BROKER_USER,
                                                // XUser::ROLE_ENTERPRISE_ADMIN,
                                                // XUser::ROLE_ENTERPRISE_USER,
                                                // XUser::ROLE_INSURED_INDIVIDUAL,
                                                // XUser::ROLE_INSURED_GROUP
                                        ];
                                        break;
                                case XUser::ROLE_PRO_USER:
                                        $roles_allowed = [
                                                // XUser::ROLE_GLOBAL_ADMIN, 
                                                // XUser::ROLE_BUSINESS_ADMIN, 
                                                // XUser::ROLE_BUSINESS_USER,
                                                // XUser::ROLE_BUSINESS_MEDICAL,
                                                // XUser::ROLE_COMPANY_ADMIN,
                                                // XUser::ROLE_COMPANY_USER,
                                                // XUser::ROLE_PRO_ADMIN,
                                                // XUser::ROLE_PRO_USER,
                                                // XUser::ROLE_BROKER_ADMIN,
                                                // XUser::ROLE_BROKER_USER,
                                                // XUser::ROLE_ENTERPRISE_ADMIN,
                                                // XUser::ROLE_ENTERPRISE_USER,
                                                // XUser::ROLE_INSURED_INDIVIDUAL,
                                                // XUser::ROLE_INSURED_GROUP
                                        ];
                                        break;

                                case XUser::ROLE_BROKER_ADMIN:
                                        $roles_allowed = [
                                                // XUser::ROLE_GLOBAL_ADMIN, 
                                                // XUser::ROLE_BUSINESS_ADMIN, 
                                                // XUser::ROLE_BUSINESS_USER,
                                                // XUser::ROLE_BUSINESS_MEDICAL,
                                                // XUser::ROLE_COMPANY_ADMIN,
                                                // XUser::ROLE_COMPANY_USER,
                                                // XUser::ROLE_PRO_ADMIN,
                                                // XUser::ROLE_PRO_USER,
                                                // XUser::ROLE_BROKER_ADMIN,
                                                // XUser::ROLE_BROKER_USER,
                                                // XUser::ROLE_ENTERPRISE_ADMIN,
                                                // XUser::ROLE_ENTERPRISE_USER,
                                                // XUser::ROLE_INSURED_INDIVIDUAL,
                                                // XUser::ROLE_INSURED_GROUP
                                        ];
                                        break;
                                case XUser::ROLE_BROKER_USER:
                                        $roles_allowed = [
                                                // XUser::ROLE_GLOBAL_ADMIN, 
                                                // XUser::ROLE_BUSINESS_ADMIN, 
                                                // XUser::ROLE_BUSINESS_USER,
                                                // XUser::ROLE_BUSINESS_MEDICAL,
                                                // XUser::ROLE_COMPANY_ADMIN,
                                                // XUser::ROLE_COMPANY_USER,
                                                // XUser::ROLE_PRO_ADMIN,
                                                // XUser::ROLE_PRO_USER,
                                                // XUser::ROLE_BROKER_ADMIN,
                                                // XUser::ROLE_BROKER_USER,
                                                // XUser::ROLE_ENTERPRISE_ADMIN,
                                                // XUser::ROLE_ENTERPRISE_USER,
                                                // XUser::ROLE_INSURED_INDIVIDUAL,
                                                // XUser::ROLE_INSURED_GROUP
                                        ];
                                        break;

                                case XUser::ROLE_ENTERPRISE_ADMIN:
                                        $roles_allowed = [
                                                // XUser::ROLE_GLOBAL_ADMIN, 
                                                // XUser::ROLE_BUSINESS_ADMIN, 
                                                // XUser::ROLE_BUSINESS_USER,
                                                // XUser::ROLE_BUSINESS_MEDICAL,
                                                // XUser::ROLE_COMPANY_ADMIN,
                                                // XUser::ROLE_COMPANY_USER,
                                                // XUser::ROLE_PRO_ADMIN,
                                                // XUser::ROLE_PRO_USER,
                                                // XUser::ROLE_BROKER_ADMIN,
                                                // XUser::ROLE_BROKER_USER,
                                                // XUser::ROLE_ENTERPRISE_ADMIN,
                                                // XUser::ROLE_ENTERPRISE_USER,
                                                // XUser::ROLE_INSURED_INDIVIDUAL,
                                                // XUser::ROLE_INSURED_GROUP
                                        ];
                                        break;
                                case XUser::ROLE_ENTERPRISE_USER:
                                        $roles_allowed = [
                                                // XUser::ROLE_GLOBAL_ADMIN, 
                                                // XUser::ROLE_BUSINESS_ADMIN, 
                                                // XUser::ROLE_BUSINESS_USER,
                                                // XUser::ROLE_BUSINESS_MEDICAL,
                                                // XUser::ROLE_COMPANY_ADMIN,
                                                // XUser::ROLE_COMPANY_USER,
                                                // XUser::ROLE_PRO_ADMIN,
                                                // XUser::ROLE_PRO_USER,
                                                // XUser::ROLE_BROKER_ADMIN,
                                                // XUser::ROLE_BROKER_USER,
                                                // XUser::ROLE_ENTERPRISE_ADMIN,
                                                // XUser::ROLE_ENTERPRISE_USER,
                                                // XUser::ROLE_INSURED_INDIVIDUAL,
                                                // XUser::ROLE_INSURED_GROUP
                                        ];
                                        break;
                        }

                        $query->whereIn('id', $roles_allowed);

                        $sv_res = $query->get();
                        return commonApiResponse(false, 'dt_success', $sv_res);
                } else {
                        $query = BusinessRole::query();
                        // Sorting
                        if ($dt_params['order_by'] && $dt_params['order_type']) {

                                $query->orderBy($dt_params['order_by'], $dt_params['order_type']);
                        }
                        // Pagination
                        $qr_result = $query->paginate($dt_params['rows_per_page']);
                        // return $qr_result->currentPage();
                        return commonApiResponse(false, 'dt_success', $qr_result->items(), $qr_result->currentPage(), $qr_result->lastPage(), $qr_result->perPage(), $qr_result->total());
                }
        } //fs_datatable



        // Service Soft Delete BusinessRole
        public function fs_delete($id)
        {
                //...................................................


                $query = BusinessRole::query();
                //if($this->org_id) $query->where( 'org_id', $this->org_id );

                // Complete model data
                $query->where('id', $id);


                $sv_obj = $query->first();

                if (modelHasAnyRelationData($sv_obj)) {
                        $msg = $this->fsv_lang(XApp::RESSOURCE_USED);
                        return $this->fsv_error($msg, "", /* data */ null, /* query */ $query, 403);
                }

                if (!$sv_obj) {
                        $msg = $this->fsv_lang('delete_ko', ['entity' => 'BusinessRole', 'id' => $id]);
                        //$this->f_audit_soft_delete(  $id,  0); // Audit Soft Delete Fail
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                }

                $sv_obj->delete();
                $sv_res = ''; //$sv_obj->toArray();     

                //$this->f_audit_soft_delete(  $id,  1); // Audit Soft Delete Success
                //$this->f_search_soft_delete( $id ); // Search index for soft delete 

                $msg = $this->fsv_lang('delete_ok', ['entity' => 'BusinessRole']);
                return $this->fsv_success('delete_success', $msg, $sv_res, $query);
        } // fs_delete


        // Service ForceDelete BusinessRole
        public function fs_force_delete($id)
        {
                //...................................................


                $query = BusinessRole::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);

                // Complete model data
                $query->where('id', $id);


                $sv_obj = $query->first();


                if (!$sv_obj) {
                        $msg = $this->fsv_lang('force_delete_ko', ['entity' => 'BusinessRole', 'id' => $id]);
                        //$this->f_audit_force_delete(  $id,  0); // Audit Force Delete Fail
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                }

                $sv_obj->forceDelete();
                $sv_res = ''; //$sv_obj->toArray();     

                //$this->f_audit_force_delete(  $id,  1); // Audit Force Delete Success
                //$this->f_search_force_delete( $id ); // Search index for force delete 


                $msg = $this->fsv_lang('force_delete_ok', ['entity' => 'BusinessRole', 'id' => $id]);
                return $this->fsv_success('delete_success', $msg, $sv_res, $query);
        } // fs_delete


        // Service Restore BusinessRole  
        public function fs_restore_delete($id)
        {
                //...................................................



                $query = BusinessRole::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);

                // Complete model data
                $query->where('id', $id);


                $sv_obj = $query->first();


                if (!$sv_obj) {
                        $msg = $this->fsv_lang('restore_ko', ['entity' => 'BusinessRole', 'id' => $id]);
                        //$this->f_audit_restore_delete(  $id,  0); // Audit Restore Delete Fail
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                }

                $sv_obj->restore(); //restoreQuietly();
                $sv_res = ''; //$sv_obj->toArray();     

                //$this->f_audit_restore_delete(  $id,  1); // Audit Restore Delete Success  
                //$this->f_search_restore_delete( $id ); // Search index for restore delete 

                $msg = $this->fsv_lang('restore_ok', ['entity' => 'BusinessRole', 'id' => $id]);
                return $this->fsv_success('delete_success', $msg, $sv_res, $query);
        } // fs_delete

        // Define Create model ALLOWED data
        public function fs_data_create()
        {
                //......................................................................

                return   [
                        'name'                           => 'required|string|max:125',
                        'desc'                           => 'required|string|max:255'

                ];
        }


        // Service Create BusinessRole
        public function fs_create($sv_data)
        {
                //...................................................


                // map service data to model ALLOWED data
                $sv_rules  = $this->fs_data_create();

                // validation & get safe data (Exception if validation error)
                $safe_data = $this->f_validate($sv_data, $sv_rules);

                $safe_data['created_at'] = $this->fnow();
                $safe_data['created_by'] = $this->user_id;
                $safe_data['updated_at'] = $this->fnow();
                $safe_data['updated_by'] = $this->user_id;

                // Complete model data
                //$safe_data['lifecycle'] = 1;

                // Attach to org_id
                //$safe_data['org_id'] = $this->org_id;

                BusinessRole::unguard();
                $sv_obj = BusinessRole::create($safe_data);
                BusinessRole::reguard();

                $sv_res = $sv_obj->toArray();

                //$this->f_audit_create(  $sv_obj->id,  1); // Audit Create Success {"cfg":""}
                //$this->f_search_create( $sv_obj->id, "name" ); // OFF Search index for create 

                $msg = $this->fsv_lang('create_ok', ['entity' => 'BusinessRole']);
                return $this->fsv_success('create_success', $msg, $sv_res /* , $query */);
        } //fs_create




        // Define Update model ALLOWED data
        public function fs_data_update()
        {
                //......................................................................

                return   [
                        'name'                           => 'required|string|max:125',
                        'desc'                           => 'required|string|max:255'


                ];
        }

        // Service Update BusinessRole
        public function fs_update($id, $sv_data)/* : User  */
        {
                //...................................................



                // map service data to model ALLOWED data
                $sv_rules  = $this->fs_data_update();

                // validation & get safe data (Exception if validation error)
                $safe_data = $this->f_validate($sv_data, $sv_rules);

                // Complete model data

                $safe_data['updated_at'] = $this->fnow();
                $safe_data['updated_by'] = $this->user_id;

                $query = BusinessRole::query();
                //if($this->org_id) $query->where( 'org_id', $this->org_id );
                $sv_obj = $query->where('id', $id)->first();
                if (!$sv_obj) {
                        $msg = $this->fsv_lang('update_ko', ['entity' => 'BusinessRole', 'id' => $id]);
                        //$this->f_audit_update(  $id,  0); // Audit Update Fail
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                }

                BusinessRole::unguard();
                $sv_obj->update($safe_data);
                BusinessRole::reguard();

                $sv_res = $sv_obj->toArray();

                //$this->f_audit_update(  $id,  1); // Audit Update Success  
                //$this->f_search_update( $id, "name" ); // OFF Search index for update 

                $msg = $this->fsv_lang('update_ok', ['entity' => 'BusinessRole', 'id' => $id]);
                return $this->fsv_success('update_success', $msg, $sv_res, $query);
        } //fs_update





        // Define List ALLOWED filters
        public function fs_filter_list()
        {
                //......................................................................

                return   [];
        } //fs_filter_list


        // Service List BusinessRole
        public function fs_list($filter_data = null)
        {
                //............................................................

                $query = BusinessRole::query();
                //if($this->org_id) $query->where( 'org_id', $this->org_id );

                $query->select(
                        'id',
                        'name',
                        'desc',
                        'updated_at',
                        'updated_by'

                );


                // Manage filter
                if ($filter_data) {
                        $filter_rules  = $this->fs_filter_list();
                        $safe_filter = $this->f_validate($filter_data, $filter_rules);
                }

                $roles_allowed = [];
                switch ($this->role_id) {

                        case XUser::ROLE_GLOBAL_ADMIN:
                                $roles_allowed = [
                                        XUser::ROLE_GLOBAL_ADMIN,
                                        XUser::ROLE_BUSINESS_ADMIN,
                                        XUser::ROLE_BUSINESS_USER,
                                        XUser::ROLE_BUSINESS_MEDICAL,
                                        //XUser::ROLE_BUSINESS_,
                                        XUser::ROLE_COMPANY_ADMIN,
                                        XUser::ROLE_COMPANY_USER,
                                        XUser::ROLE_PRO_ADMIN,
                                        XUser::ROLE_PRO_USER,
                                        XUser::ROLE_BROKER_ADMIN,
                                        XUser::ROLE_BROKER_USER,
                                        XUser::ROLE_ENTERPRISE_ADMIN,
                                        XUser::ROLE_ENTERPRISE_USER,
                                        XUser::ROLE_INSURED_INDIVIDUAL,
                                        XUser::ROLE_INSURED_GROUP
                                ];
                                break;

                        case XUser::ROLE_BUSINESS_ADMIN:
                                $roles_allowed = [
                                        //XUser::ROLE_GLOBAL_ADMIN, 
                                        XUser::ROLE_BUSINESS_ADMIN,
                                        XUser::ROLE_BUSINESS_USER,
                                        XUser::ROLE_BUSINESS_MEDICAL,
                                        XUser::ROLE_COMPANY_ADMIN,
                                        XUser::ROLE_COMPANY_USER,
                                        XUser::ROLE_PRO_ADMIN,
                                        XUser::ROLE_PRO_USER,
                                        XUser::ROLE_BROKER_ADMIN,
                                        XUser::ROLE_BROKER_USER,
                                        XUser::ROLE_ENTERPRISE_ADMIN,
                                        XUser::ROLE_ENTERPRISE_USER,
                                        XUser::ROLE_INSURED_INDIVIDUAL,
                                        XUser::ROLE_INSURED_GROUP
                                ];
                                break;

                        case XUser::ROLE_BUSINESS_USER:
                                $roles_allowed = [
                                        // XUser::ROLE_GLOBAL_ADMIN, 
                                        // XUser::ROLE_BUSINESS_ADMIN, 
                                        XUser::ROLE_BUSINESS_USER,
                                        XUser::ROLE_BUSINESS_MEDICAL,
                                        // XUser::ROLE_COMPANY_ADMIN,
                                        // XUser::ROLE_COMPANY_USER,
                                        // XUser::ROLE_PRO_ADMIN,
                                        // XUser::ROLE_PRO_USER,
                                        // XUser::ROLE_BROKER_ADMIN,
                                        // XUser::ROLE_BROKER_USER,
                                        // XUser::ROLE_ENTERPRISE_ADMIN,
                                        // XUser::ROLE_ENTERPRISE_USER,
                                        // XUser::ROLE_INSURED_INDIVIDUAL,
                                        // XUser::ROLE_INSURED_GROUP
                                ];
                                break;

                        case XUser::ROLE_BUSINESS_MEDICAL:
                                $roles_allowed = [
                                        // XUser::ROLE_GLOBAL_ADMIN, 
                                        // XUser::ROLE_BUSINESS_ADMIN, 
                                        XUser::ROLE_BUSINESS_USER,
                                        XUser::ROLE_BUSINESS_MEDICAL,
                                        // XUser::ROLE_COMPANY_ADMIN,
                                        // XUser::ROLE_COMPANY_USER,
                                        // XUser::ROLE_PRO_ADMIN,
                                        // XUser::ROLE_PRO_USER,
                                        // XUser::ROLE_BROKER_ADMIN,
                                        // XUser::ROLE_BROKER_USER,
                                        // XUser::ROLE_ENTERPRISE_ADMIN,
                                        // XUser::ROLE_ENTERPRISE_USER,
                                        // XUser::ROLE_INSURED_INDIVIDUAL,
                                        // XUser::ROLE_INSURED_GROUP
                                ];
                                break;


                        case XUser::ROLE_COMPANY_ADMIN:
                                $roles_allowed = [
                                        // XUser::ROLE_GLOBAL_ADMIN, 
                                        // XUser::ROLE_BUSINESS_ADMIN, 
                                        // XUser::ROLE_BUSINESS_USER,
                                        // XUser::ROLE_BUSINESS_MEDICAL,
                                        XUser::ROLE_COMPANY_ADMIN,
                                        XUser::ROLE_COMPANY_USER,
                                        // XUser::ROLE_PRO_ADMIN,
                                        // XUser::ROLE_PRO_USER,
                                        // XUser::ROLE_BROKER_ADMIN,
                                        // XUser::ROLE_BROKER_USER,
                                        // XUser::ROLE_ENTERPRISE_ADMIN,
                                        // XUser::ROLE_ENTERPRISE_USER,
                                        // XUser::ROLE_INSURED_INDIVIDUAL,
                                        // XUser::ROLE_INSURED_GROUP
                                ];
                                break;
                        case XUser::ROLE_COMPANY_USER:
                                $roles_allowed = [
                                        // XUser::ROLE_GLOBAL_ADMIN, 
                                        // XUser::ROLE_BUSINESS_ADMIN, 
                                        // XUser::ROLE_BUSINESS_USER,
                                        // XUser::ROLE_BUSINESS_MEDICAL,
                                        XUser::ROLE_COMPANY_ADMIN,
                                        XUser::ROLE_COMPANY_USER,
                                        // XUser::ROLE_PRO_ADMIN,
                                        // XUser::ROLE_PRO_USER,
                                        // XUser::ROLE_BROKER_ADMIN,
                                        // XUser::ROLE_BROKER_USER,
                                        // XUser::ROLE_ENTERPRISE_ADMIN,
                                        // XUser::ROLE_ENTERPRISE_USER,
                                        // XUser::ROLE_INSURED_INDIVIDUAL,
                                        // XUser::ROLE_INSURED_GROUP
                                ];
                                break;

                        case XUser::ROLE_PRO_ADMIN:
                                $roles_allowed = [
                                        // XUser::ROLE_GLOBAL_ADMIN, 
                                        // XUser::ROLE_BUSINESS_ADMIN, 
                                        // XUser::ROLE_BUSINESS_USER,
                                        // XUser::ROLE_BUSINESS_MEDICAL,
                                        // XUser::ROLE_COMPANY_ADMIN,
                                        // XUser::ROLE_COMPANY_USER,
                                        XUser::ROLE_PRO_ADMIN,
                                        XUser::ROLE_PRO_USER,
                                        // XUser::ROLE_BROKER_ADMIN,
                                        // XUser::ROLE_BROKER_USER,
                                        // XUser::ROLE_ENTERPRISE_ADMIN,
                                        // XUser::ROLE_ENTERPRISE_USER,
                                        // XUser::ROLE_INSURED_INDIVIDUAL,
                                        // XUser::ROLE_INSURED_GROUP
                                ];
                                break;
                        case XUser::ROLE_PRO_USER:
                                $roles_allowed = [
                                        // XUser::ROLE_GLOBAL_ADMIN, 
                                        // XUser::ROLE_BUSINESS_ADMIN, 
                                        // XUser::ROLE_BUSINESS_USER,
                                        // XUser::ROLE_BUSINESS_MEDICAL,
                                        // XUser::ROLE_COMPANY_ADMIN,
                                        // XUser::ROLE_COMPANY_USER,
                                        XUser::ROLE_PRO_ADMIN,
                                        XUser::ROLE_PRO_USER,
                                        // XUser::ROLE_BROKER_ADMIN,
                                        // XUser::ROLE_BROKER_USER,
                                        // XUser::ROLE_ENTERPRISE_ADMIN,
                                        // XUser::ROLE_ENTERPRISE_USER,
                                        // XUser::ROLE_INSURED_INDIVIDUAL,
                                        // XUser::ROLE_INSURED_GROUP
                                ];
                                break;

                        case XUser::ROLE_BROKER_ADMIN:
                                $roles_allowed = [
                                        // XUser::ROLE_GLOBAL_ADMIN, 
                                        // XUser::ROLE_BUSINESS_ADMIN, 
                                        // XUser::ROLE_BUSINESS_USER,
                                        // XUser::ROLE_BUSINESS_MEDICAL,
                                        // XUser::ROLE_COMPANY_ADMIN,
                                        // XUser::ROLE_COMPANY_USER,
                                        // XUser::ROLE_PRO_ADMIN,
                                        // XUser::ROLE_PRO_USER,
                                        XUser::ROLE_BROKER_ADMIN,
                                        XUser::ROLE_BROKER_USER,
                                        // XUser::ROLE_ENTERPRISE_ADMIN,
                                        // XUser::ROLE_ENTERPRISE_USER,
                                        // XUser::ROLE_INSURED_INDIVIDUAL,
                                        // XUser::ROLE_INSURED_GROUP
                                ];
                                break;
                        case XUser::ROLE_BROKER_USER:
                                $roles_allowed = [
                                        // XUser::ROLE_GLOBAL_ADMIN, 
                                        // XUser::ROLE_BUSINESS_ADMIN, 
                                        // XUser::ROLE_BUSINESS_USER,
                                        // XUser::ROLE_BUSINESS_MEDICAL,
                                        // XUser::ROLE_COMPANY_ADMIN,
                                        // XUser::ROLE_COMPANY_USER,
                                        // XUser::ROLE_PRO_ADMIN,
                                        // XUser::ROLE_PRO_USER,
                                        XUser::ROLE_BROKER_ADMIN,
                                        XUser::ROLE_BROKER_USER,
                                        // XUser::ROLE_ENTERPRISE_ADMIN,
                                        // XUser::ROLE_ENTERPRISE_USER,
                                        // XUser::ROLE_INSURED_INDIVIDUAL,
                                        // XUser::ROLE_INSURED_GROUP
                                ];
                                break;

                        case XUser::ROLE_ENTERPRISE_ADMIN:
                                $roles_allowed = [
                                        // XUser::ROLE_GLOBAL_ADMIN, 
                                        // XUser::ROLE_BUSINESS_ADMIN, 
                                        // XUser::ROLE_BUSINESS_USER,
                                        // XUser::ROLE_BUSINESS_MEDICAL,
                                        // XUser::ROLE_COMPANY_ADMIN,
                                        // XUser::ROLE_COMPANY_USER,
                                        // XUser::ROLE_PRO_ADMIN,
                                        // XUser::ROLE_PRO_USER,
                                        // XUser::ROLE_BROKER_ADMIN,
                                        // XUser::ROLE_BROKER_USER,
                                        XUser::ROLE_ENTERPRISE_ADMIN,
                                        XUser::ROLE_ENTERPRISE_USER,
                                        // XUser::ROLE_INSURED_INDIVIDUAL,
                                        // XUser::ROLE_INSURED_GROUP
                                ];
                                break;
                        case XUser::ROLE_ENTERPRISE_USER:
                                $roles_allowed = [
                                        // XUser::ROLE_GLOBAL_ADMIN, 
                                        // XUser::ROLE_BUSINESS_ADMIN, 
                                        // XUser::ROLE_BUSINESS_USER,
                                        // XUser::ROLE_BUSINESS_MEDICAL,
                                        // XUser::ROLE_COMPANY_ADMIN,
                                        // XUser::ROLE_COMPANY_USER,
                                        // XUser::ROLE_PRO_ADMIN,
                                        // XUser::ROLE_PRO_USER,
                                        // XUser::ROLE_BROKER_ADMIN,
                                        // XUser::ROLE_BROKER_USER,
                                        XUser::ROLE_ENTERPRISE_ADMIN,
                                        XUser::ROLE_ENTERPRISE_USER,
                                        // XUser::ROLE_INSURED_INDIVIDUAL,
                                        // XUser::ROLE_INSURED_GROUP
                                ];
                                break;
                }

                $query->whereIn('id', $roles_allowed);

                $sv_res = $query->get();


                //$this->f_audit_list(  1); // Audit List Success  

                $msg = $this->fsv_lang('list_ok', ['entity' => 'BusinessRole']);
                return $this->fsv_success('list_success', $msg, $sv_res, $query);

                return $dt;
        } //fs_list




        // Define DataTable ALLOWED filters
        public function fs_filter_datatable()
        {
                //......................................................................

                return   [];
        }

        // Service DataTables BusinessRole
        public function fs_datatable($dt_params, $filter = null)
        {
                //............................................................

                $query = BusinessRole::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);

                $query->select(
                        'id',
                        'name',
                        'desc',
                        'updated_at',
                        'updated_by'

                );

                // Manage filter
                // . . . 

                $colsToSearch = ['name', 'email'];


                $dt = $this->fsv_dt_core($query, $dt_params, $colsToSearch);


                //$this->f_audit_list(  1); // Audit List Success  


                return $dt;
        } //fs_datatable


}
