<?php
/* Service <PasswordChangeSelfService> - Application Logic & Services Implementation
** Version 2024-05-19 21:42:57
** Copyright NecxTec - All rights reserved
*/
namespace App\Src\security\businessuser\Service;

use App\Core\ServiceCore;
use App\Src\security\businessuser\Model\PasswordChangeSelf;

class PasswordChangeSelfService extends ServiceCore {
//:::::::::::::::::::::::::::::::::::::::


    public const DOMAIN_ID  = 10000000;
    public const SERVICE_ID = 10001000;
    public const ENTITY_ID  = 10001007;

    public const DOMAIN     = 'security';
    public const SERVICE    = 'businessuser';
    public const ENTITY     = 'PasswordChangeSelf';
    public const TABLE      = 'apc_password_change_self';
    public const COMPONENET = 'S';



    // Service Get PasswordChangeSelf
    public function fs_get( $id ) {
    //...................................................

                $query = PasswordChangeSelf::query();
                if($this->org_id) $query->where( 'org_id', $this->org_id );
                
                // Complete model data
                $query->select( 
			'id',
			'org_id',
			'user_id'

                        )

                ->where('id', $id)
                ;


                $sv_obj = $query->first();



                if(!$sv_obj){
                        $msg = $this->fsv_lang('get_ko', ['entity' => 'PasswordChangeSelf', 'id' => $id]);
                        //$this->f_audit_read(  $id,  0); // Audit Read Fail
                        return $this->fsv_error( XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query );
                        }  

                $sv_res = $sv_obj->toArray();   

                //$this->f_audit_read(  $id,  1); // Audit Read Success  
                
                $msg = $this->fsv_lang('get_ok', ['entity' => 'PasswordChangeSelf']);
                return $this->fsv_success( 'get_success', $msg, $sv_res  , $query );
                

        }// fs_get



    // Service Soft Delete PasswordChangeSelf
    public function fs_delete( $id ) {
    //...................................................


                $query = PasswordChangeSelf::query();
                if($this->org_id) $query->where( 'org_id', $this->org_id );

                // Complete model data
                $query->where('id', $id);


                $sv_obj = $query->first();


                if(!$sv_obj) {
                        $msg = $this->fsv_lang('delete_ko', ['entity' => 'PasswordChangeSelf', 'id' => $id]);
                        $this->f_audit_soft_delete(  $id,  0); // Audit Soft Delete Fail
                        return $this->fsv_error( XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query );
                        }

                $sv_obj->delete();
                $sv_res = ''; //$sv_obj->toArray();     

                $this->f_audit_soft_delete(  $id,  1); // Audit Soft Delete Success
                //$this->f_search_soft_delete( $id ); // Search index for soft delete 
                
                $msg = $this->fsv_lang('delete_ok', ['entity' => 'PasswordChangeSelf']);
                return $this->fsv_success( 'delete_success', $msg, $sv_res  , $query );
                

        }// fs_delete


    // Service ForceDelete PasswordChangeSelf
    public function fs_force_delete( $id ) {
    //...................................................


                $query = PasswordChangeSelf::query();
                if($this->org_id) $query->where( 'org_id', $this->org_id );

                // Complete model data
                $query->where('id', $id)
                ;


                $sv_obj = $query->first();


                if(!$sv_obj) {
                        $msg = $this->fsv_lang('force_delete_ko', ['entity' => 'PasswordChangeSelf', 'id' => $id]);
                        $this->f_audit_force_delete(  $id,  0); // Audit Force Delete Fail
                        return $this->fsv_error( XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query );
                        }

                $sv_obj->forceDelete();
                $sv_res = ''; //$sv_obj->toArray();     

                $this->f_audit_force_delete(  $id,  1); // Audit Force Delete Success
                //$this->f_search_force_delete( $id ); // Search index for force delete 

                
                $msg = $this->fsv_lang('force_delete_ok', ['entity' => 'PasswordChangeSelf', 'id' => $id]);
                return $this->fsv_success( 'delete_success', $msg, $sv_res  , $query );
                

        }// fs_delete


    // Service Restore PasswordChangeSelf  
    public function fs_restore_delete( $id ) {
    //...................................................


        
                $query = PasswordChangeSelf::query();
                if($this->org_id) $query->where( 'org_id', $this->org_id );

                // Complete model data
                $query->where('id', $id);


                $sv_obj = $query->first();


                if(!$sv_obj) {
                        $msg = $this->fsv_lang('restore_ko', ['entity' => 'PasswordChangeSelf', 'id' => $id]);
                        $this->f_audit_restore_delete(  $id,  0); // Audit Restore Delete Fail
                        return $this->fsv_error( XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query );
                        }

                $sv_obj->restore(); //restoreQuietly();
                $sv_res = ''; //$sv_obj->toArray();     

                $this->f_audit_restore_delete(  $id,  1); // Audit Restore Delete Success  
                //$this->f_search_restore_delete( $id ); // Search index for restore delete 
                
                $msg = $this->fsv_lang('restore_ok', ['entity' => 'PasswordChangeSelf', 'id' => $id]);
                return $this->fsv_success( 'delete_success', $msg, $sv_res  , $query );
                

        }// fs_delete

    // Define Create model ALLOWED data
    public function fs_data_create(){
    //......................................................................
    
        return   [
		'user_id'                        => 'required|integer'

                ];
        }


    // Service Create PasswordChangeSelf
    public function fs_create( $sv_data ){
    //...................................................

        
                // map service data to model ALLOWED data
                $sv_rules  = $this->fs_data_create();

                // validation & get safe data (Exception if validation error)
                $safe_data = $this->fsv_validate( $sv_data, $sv_rules );

                $safe_data['created_at'] = $this->fnow();
                $safe_data['created_by'] = $this->user_id;
                $safe_data['updated_at'] = $this->fnow();
                $safe_data['updated_by'] = $this->user_id;

                // Complete model data
                //$safe_data['lifecycle'] = 1;

                // Attach to org_id
                $safe_data['org_id'] = $this->org_id;

                PasswordChangeSelf::unguard();
                $sv_obj = PasswordChangeSelf::create($safe_data);
                PasswordChangeSelf::reguard();

                $sv_res = $sv_obj->toArray();     

                $this->f_audit_create(  $sv_obj->id,  1); // Audit Create Success {"cfg":"CUD","C":1,"U":1,"D":1}
                //$this->f_search_create( $sv_obj->id, "name" ); // OFF Search index for create 

                $msg = $this->fsv_lang('create_ok', ['entity' => 'PasswordChangeSelf']);
                return $this->fsv_success( 'create_success', $msg, $sv_res /* , $query */ );

                

        }//fs_create




    // Define Update model ALLOWED data
    public function fs_data_update(){
    //......................................................................
    
        return   [
		'user_id'                        => 'required|integer'


                ];
        }

    // Service Update PasswordChangeSelf
    public function fs_update( $id, $sv_data )/* : User  */{
    //...................................................

        

                // map service data to model ALLOWED data
                $sv_rules  = $this->fs_data_update();

                // validation & get safe data (Exception if validation error)
                $safe_data = $this->fsv_validate( $sv_data, $sv_rules );

                // Complete model data

                $safe_data['updated_at'] = $this->fnow();
                $safe_data['updated_by'] = $this->user_id;

                $query = PasswordChangeSelf::query();
                if($this->org_id) $query->where( 'org_id', $this->org_id );
                $sv_obj = $query->where('id', $id)->first();
                if(!$sv_obj) {
                        $msg = $this->fsv_lang('update_ko', ['entity' => 'PasswordChangeSelf', 'id' => $id]);
                        $this->f_audit_update(  $id,  0); // Audit Update Fail
                        return $this->fsv_error( XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query );
                        }

                PasswordChangeSelf::unguard();
                $sv_obj->update($safe_data);
                PasswordChangeSelf::reguard();

                $sv_res = $sv_obj->toArray();     

                $this->f_audit_update(  $id,  1); // Audit Update Success  
                //$this->f_search_update( $id, "name" ); // OFF Search index for update 

                $msg = $this->fsv_lang('update_ok', ['entity' => 'PasswordChangeSelf', 'id' => $id]);
                return $this->fsv_success( 'update_success', $msg, $sv_res , $query );
                

        }//fs_update





    // Define List ALLOWED filters
    public function fs_filter_list(){
    //......................................................................
    
        return   [


                ];
        }//fs_filter_list


    // Service List PasswordChangeSelf
    public function fs_list( $filter_data=null  ) {
    //............................................................

                $query = PasswordChangeSelf::query();
                if($this->org_id) $query->where( 'org_id', $this->org_id );

                $query->select(
			'id',
			'org_id',
			'user_id'

                        );


                // Manage filter
                if( $filter_data ){
                        $filter_rules  = $this->fs_filter_list();
                        $safe_filter = $this->fsv_validate( $filter_data, $filter_rules );
                        }


                $sv_res = $query->get();


                //$this->f_audit_list(  1); // Audit List Success  

                $msg = $this->fsv_lang('list_ok', ['entity' => 'PasswordChangeSelf']);
                return $this->fsv_success( 'list_success', $msg, $sv_res , $query );
        

        }//fs_list




    // Define DataTable ALLOWED filters
    public function fs_filter_datatable(){
    //......................................................................
    
        return   [

                ];
        }

    // Service DataTables PasswordChangeSelf
    public function fs_datatable( $dt_params, $filter_data=null  ) {
    //............................................................

                $query = PasswordChangeSelf::query();
                if($this->org_id) $query->where( 'org_id', $this->org_id );

                $query->select(
			'id',
			'org_id',
			'user_id'

                        );


                // Manage filter
                if( $filter_data ){
                        $filter_rules  = $this->fs_filter_list();
                        $safe_filter = $this->fsv_validate( $filter_data, $filter_rules );
                        }

                $colsToSearch = [ 'name', 'email' ];


                $dt = $this->fsv_dt_core( $query, $dt_params, $colsToSearch);


                //$this->f_audit_list(  1); // Audit List Success  

                $msg = $this->fsv_lang('list_ok', ['entity' => 'PasswordChangeSelf']);
                return $this->fsv_success( 'dt_success', $msg, $dt , $query );

                

        }//fs_datatable


}
