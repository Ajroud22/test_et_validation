<?php
/* Service <BusinessRightService> - Application Logic & Services Implementation
** Version 2024-05-11 19:46:16
** Copyright NecxTec - All rights reserved
*/
namespace App\Src\security\businessuser\Service;

use App\Core\ServiceCore;
use App\Src\security\businessuser\Model\BusinessUser;
use App\Src\security\businessuser\Model\BusinessRight;
use App\Core\XUserRoleScope;

class BusinessRightService extends ServiceCore {
//:::::::::::::::::::::::::::::::::::::::


    public const DOMAIN_ID  = 10000000;
    public const SERVICE_ID = 10001000;
    public const ENTITY_ID  = 10001003;

    public const DOMAIN     = 'security';
    public const SERVICE    = 'businessuser';
    public const ENTITY     = 'BusinessRight';
    public const TABLE      = 'user_right';
    public const COMPONENET = 'S';




    // Service Get BusinessRight
    public function fs_get( $id ) {
    //...................................................

               $query = BusinessUser::query();
                if($this->org_id) $query->where( 'org_id', $this->org_id );
                
                // Complete model data
                $query->select( 
			'id',
			'org_id',
			'suborg_id',
			'role_id',
			'name',
			'username',
			'email',
			//'email_verified_at',
			//'password',
			//'api_token',
			//'remember_token',
			//'suspended_at',
			'state',
			'updated_at',
			'deleted_at',
			'updated_by'
                        )->where('id', $id);


                $user_obj = $query->first();



                if(!$user_obj){
                        $msg = $this->fsv_lang('get_ko', ['entity' => 'BusinessUser', 'id' => $id]);
                        //$this->f_audit_read(  $id,  0); // Audit Read Fail
                        return $this->fsv_error( XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query );
                        }  


                //------------------------------
                $query = BusinessRight::query();
                if($this->org_id) $query->where( 'org_id', $this->org_id );
                
                // Complete model data
                $query->select( 
			'id',
			//'org_id',
			'role_id',
			'rights',
			'updated_at',
			'updated_by'
                        )

                ->where('id', $id);

                $right_obj = $query->first();


                // si pad de rights on les init
                if(!$right_obj){

                        $fill_default_rights = true;
                        $user_rights = $this->fs_role_default_rights( $user_obj->role_id, $fill_default_rights );
                        }  

                else {
                        $json_user_rights = $right_obj->rights;   
                        
                        // existe en db et renseigné
                        if( $json_user_rights ){
                                
                                // prepare les right elligibles au role
                                $role_rights = $this->fs_role_default_rights( $user_obj->role_id, false);

                                // decode rights String => object
                                $db_user_rights = json_decode($json_user_rights, true); 

                                // merge les rights DB avec les rights du scope associé au role
                                $user_rights = $this->fs_merge_rights_with_role_scope( $role_rights, $db_user_rights );
                                }

                        // existe en db mais vide
                        else{
                                $user_rights = $this->fs_role_default_rights( $user_obj->role_id, true );

                                }

                        }

                // add labels to rights
                $right_labels = $this->fs_rights_labels( $user_rights );

                //$this->f_audit_read(  $id,  1); // Audit Read Success  
                
                $msg = $this->fsv_lang(         'get_ok', ['entity' => 'BusinessRight']);
                return $this->fsv_success(      'get_success', $msg, ['rights' => $user_rights, 'labels' => $right_labels, 'role_id' => $user_obj->role_id ]  , $query );
                

        }// fs_get




    // Service Get BusinessRight for security
    // version autonome sans context positionné via scope
    public function fs_get_for_security( $id, $org_id, $role_id ) {
    //...................................................

                //------------------------------
                $query = BusinessRight::query();
                if($org_id) $query->where( 'org_id', $org_id );
                
                // Complete model data
                $query->select( 
                                'id', 'rights' //,//'org_id',//'role_id',//'updated_at',//'updated_by'
                                )->where('id', $id);

                $right_obj = $query->first();


                // si pad de rights on les init
                if(!$right_obj){

                        $fill_default_rights = true;
                        $user_rights = $this->fs_role_default_rights( $role_id, $fill_default_rights );
                        }  

                else {
                        $json_user_rights = $right_obj->rights;   
                        
                        // existe en db et renseigné
                        if( $json_user_rights ){
                                
                                // prepare les right elligibles au role
                                $role_rights = $this->fs_role_default_rights( $role_id, false);

                                // decode rights String => object
                                $db_user_rights = json_decode($json_user_rights, true); 

                                // merge les rights DB avec les rights du scope associé au role
                                $user_rights = $this->fs_merge_rights_with_role_scope( $role_rights, $db_user_rights );
                                }

                        // existe en db mais vide
                        else{
                                $user_rights = $this->fs_role_default_rights( $role_id, true );

                                }

                        }

                return $user_rights;
                // add labels to rights
                //$right_labels = $this->fs_rights_labels( $user_rights );

                //$this->f_audit_read(  $id,  1); // Audit Read Success  
                
                //$msg = $this->fsv_lang(         'get_ok', ['entity' => 'BusinessRight']);
                //return $this->fsv_success(      'get_success', $msg, ['rights' => $user_rights, 'labels' => $right_labels, 'role_id' => $user_obj->role_id ]  , $query );
                

        }// fs_get




    // Define Update model ALLOWED data
    public function fs_data_update(){
    //......................................................................
    
        return   [
		// 'user_id'                        => 'required|integer',
		 'role_id'                        => 'required|integer',
		'rights'                         => 'required|string'


                ];
        }

    // Service Update BusinessRight
    public function fs_update( $id, $sv_data )/* : User  */{
    //...................................................

        

                // map service data to model ALLOWED data
                $sv_rules  = $this->fsv_data_update();

                // validation & get safe data (Exception if validation error)
                $safe_data = $this->fsv_validate( $sv_data, $sv_rules );

                // Complete model data
                $safe_data['id'] = $id;
                $safe_data['org_id'] = $this->org_id;

                $safe_data['updated_at'] = $this->fnow();
                $safe_data['updated_by'] = $this->user_id;

                $query = BusinessRight::query();
                if($this->org_id) $query->where( 'org_id', $this->org_id );

                $sv_obj = $query->where('id', $id)->first();
                //echo $query->toSql(); exit;

                // si pas dans DB => Create !
                if(!$sv_obj) {


                                BusinessRight::unguard();
                                $sv_obj = BusinessRight::create($safe_data);
                                BusinessRight::reguard();

                                $this->f_audit_update(  $id,  1); // Audit Update Success  

                                $msg = $this->fsv_lang('create_ok', ['entity' => 'BusinessRight', 'id' => $id]);
                                return $this->fsv_success( 'create_success', $msg, $sv_obj->toArray() , $query );

                                // $msg = $this->fsv_lang('update_ko', ['entity' => 'BusinessRight', 'id' => $id]);
                                // $this->f_audit_update(  $id,  0); // Audit Update Fail
                                // return $this->fsv_error( XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query );
                                }

                BusinessRight::unguard();
                $sv_obj->update($safe_data);
                BusinessRight::reguard();

                $sv_res = $sv_obj->toArray();     

                $this->f_audit_update(  $id,  1); // Audit Update Success  
                //$this->f_search_update( $id, "name" ); // OFF Search index for update 

                $msg = $this->fsv_lang('update_ok', ['entity' => 'BusinessRight', 'id' => $id]);
                return $this->fsv_success( 'update_success', $msg, $sv_res , $query );
                

        }//fs_update











    // Service Extraire les droits affecté uniquement depuis le masque du scope renseigné par UI
    // $role_scope sit les données compacté domain->service->{ * V M C }
    private function fs_extract_rights_from_role_scope( $role_scope ) {
    //...................................................

        $rights = [];
        foreach ($role_scope as $domain_name => $domain) {
                        foreach ($domain as $service_name => $service_rights) {

                                        //if( isset($service_rights['*']) && $service_rights['*']==1 ) {if((!isset($rights[$domain_name]))) $rights[$domain_name] = []; $rights[$domain_name][$service_name]['*'] = 1;}
                                        if( isset($service_rights['V']) && $service_rights['V']==1 ) {if((!isset($rights[$domain_name]))) $rights[$domain_name] = []; $rights[$domain_name][$service_name]['V'] = 1;}
                                        if( isset($service_rights['M']) && $service_rights['M']==1 ) {if((!isset($rights[$domain_name]))) $rights[$domain_name] = []; $rights[$domain_name][$service_name]['M'] = 1;}
                                        //if( isset($service_rights['C']) && $service_rights['C']==1 ) {if((!isset($rights[$domain_name]))) $rights[$domain_name] = []; $rights[$domain_name][$service_name]['C'] = 1;}
                                        }
        
                        }

        return $rights;
    }




    // Service Initialize Role Default Rights
    private function fs_merge_rights_with_role_scope( $role_scope, $user_rights ) {
    //...................................................

        $rights = [];
        foreach ($role_scope as $domain_name => $domain) {
                        //$domain_name = $domain['domain'];
                        $rights[$domain_name] = [];
                        foreach ($domain as $service_name => $service) {

                                        //$service_name = $service['service'];

                                        $rights[$domain_name][$service_name] = [ 'V'=>0, 'M'=>0 ];

                                        if( 
                                                        isset($user_rights)
                                                &&      isset($user_rights[$domain_name])
                                                &&      isset($user_rights[$domain_name][$service_name])
                                                ){

                                                $service_rights = $user_rights[$domain_name][$service_name];
                                                //if( isset($service_rights['*']) && $service_rights['*']==1 ) { $rights[$domain_name][$service_name]['*'] = 1; }
                                                if( isset($service_rights['V']) && $service_rights['V']==1 ) { $rights[$domain_name][$service_name]['V'] = 1; }
                                                if( isset($service_rights['M']) && $service_rights['M']==1 ) { $rights[$domain_name][$service_name]['M'] = 1; }
                                                //if( isset($service_rights['C']) && $service_rights['C']==1 ) { $rights[$domain_name][$service_name]['C'] = 1; }
                                                }

                                        }
        
                        }

        return $rights;
    }



    // Service Initialize Role Default Rights
    private function fs_role_default_rights( $role_id, $fill_default_rights=false ) {
    //...................................................

        $role_scope = XUserRoleScope::ROLE_SERVICE_SCOPE[ $role_id ];

        $rights = [];
        foreach ($role_scope as $domain_id => $domain) {
                        
                        $domain_name = $domain['domain'];
                        if( $domain_name == 'platform' ) continue;

                        $rights[$domain_name] = [];
                        foreach ($domain['services'] as $service_id => $service) {

                                        $default_rights = [];
                                        if( $fill_default_rights == true )
                                        $default_rights = [
                                                         'V'     =>      1,
                                                         //'M'     =>      1,
                                                        // 'C'     =>      1,
                                                        ];

                                        $rights[$domain['domain']][$service['service']] = $default_rights;
                                        }
        
                        }

        return $rights;
    }


    // Service Initialize Role Default Rights
    private function fs_rights_labels( $rights ) {
    //...................................................
        $right_labels = [];
        foreach ($rights as $domain_name => $domain) {
                        //$domaine_name = $domain['domain'];
                        $domain_label = __('entity.domain.' . $domain_name);

                        $right_labels[$domain_name] = $domain_label;
                        foreach ($domain as $service_name => $service) {

                                        //$service_name = $service['service'];
                                        $service_label = __("entity.domains.$domain_name.$service_name" );

                                        $right_labels["$domain_name.$service_name"] = $service_label;
                                        }
                        }

        return $right_labels;
        }















    // Define Create model ALLOWED data
    public function fs_data_create(){
    //......................................................................
    
        return   [
		'user_id'                        => 'required|integer',
		'role_id'                        => 'required|integer',
		'rights'                         => 'required|string'

                ];
        }


    // Service Create BusinessRight
    public function fs_create( $sv_data ){
    //...................................................

        
                // map service data to model ALLOWED data
                $sv_rules  = $this->fsv_data_create();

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

                BusinessRight::unguard();
                $sv_obj = BusinessRight::create($safe_data);
                BusinessRight::reguard();

                $sv_res = $sv_obj->toArray();     

                $this->f_audit_create(  $sv_obj->id,  1); // Audit Create Success {"cfg":"CUD","C":1,"U":1,"D":1}
                //$this->f_search_create( $sv_obj->id, "name" ); // OFF Search index for create 

                $msg = $this->fsv_lang('create_ok', ['entity' => 'BusinessRight']);
                return $this->fsv_success( 'create_success', $msg, $sv_res /* , $query */ );

                

        }//fs_create








/**
 * #############################################################################
 */





    // Service Soft Delete BusinessRight
    public function fs_delete( $id ) {
    //...................................................


                $query = BusinessRight::query();
                if($this->org_id) $query->where( 'org_id', $this->org_id );

                // Complete model data
                $query->where('id', $id);


                $sv_obj = $query->first();


                if(!$sv_obj) {
                        $msg = $this->fsv_lang('delete_ko', ['entity' => 'BusinessRight', 'id' => $id]);
                        $this->f_audit_soft_delete(  $id,  0); // Audit Soft Delete Fail
                        return $this->fsv_error( XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query );
                        }

                $sv_obj->delete();
                $sv_res = ''; //$sv_obj->toArray();     

                $this->f_audit_soft_delete(  $id,  1); // Audit Soft Delete Success
                //$this->f_search_soft_delete( $id ); // Search index for soft delete 
                
                $msg = $this->fsv_lang('delete_ok', ['entity' => 'BusinessRight']);
                return $this->fsv_success( 'delete_success', $msg, $sv_res  , $query );
                

        }// fs_delete


    // Service ForceDelete BusinessRight
    public function fs_force_delete( $id ) {
    //...................................................


                $query = BusinessRight::query();
                if($this->org_id) $query->where( 'org_id', $this->org_id );

                // Complete model data
                $query->where('id', $id)
                ;


                $sv_obj = $query->first();


                if(!$sv_obj) {
                        $msg = $this->fsv_lang('force_delete_ko', ['entity' => 'BusinessRight', 'id' => $id]);
                        $this->f_audit_force_delete(  $id,  0); // Audit Force Delete Fail
                        return $this->fsv_error( XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query );
                        }

                $sv_obj->forceDelete();
                $sv_res = ''; //$sv_obj->toArray();     

                $this->f_audit_force_delete(  $id,  1); // Audit Force Delete Success
                //$this->f_search_force_delete( $id ); // Search index for force delete 

                
                $msg = $this->fsv_lang('force_delete_ok', ['entity' => 'BusinessRight', 'id' => $id]);
                return $this->fsv_success( 'delete_success', $msg, $sv_res  , $query );
                

        }// fs_delete


    // Service Restore BusinessRight  
    public function fs_restore_delete( $id ) {
    //...................................................


        
                $query = BusinessRight::query();
                if($this->org_id) $query->where( 'org_id', $this->org_id );

                // Complete model data
                $query->where('id', $id);


                $sv_obj = $query->first();


                if(!$sv_obj) {
                        $msg = $this->fsv_lang('restore_ko', ['entity' => 'BusinessRight', 'id' => $id]);
                        $this->f_audit_restore_delete(  $id,  0); // Audit Restore Delete Fail
                        return $this->fsv_error( XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query );
                        }

                $sv_obj->restore(); //restoreQuietly();
                $sv_res = ''; //$sv_obj->toArray();     

                $this->f_audit_restore_delete(  $id,  1); // Audit Restore Delete Success  
                //$this->f_search_restore_delete( $id ); // Search index for restore delete 
                
                $msg = $this->fsv_lang('restore_ok', ['entity' => 'BusinessRight', 'id' => $id]);
                return $this->fsv_success( 'delete_success', $msg, $sv_res  , $query );
                

        }// fs_delete




    // Define List ALLOWED filters
    public function fs_filter_list(){
    //......................................................................
    
        return   [


                ];
        }//fs_filter_list


    // Service List BusinessRight
    public function fs_list( $filter_data=null  ) {
    //............................................................

                $query = BusinessRight::query();
                if($this->org_id) $query->where( 'org_id', $this->org_id );

                $query->select(
			'user_id',
			'org_id',
			'role_id',
			'rights',
			'updated_at',
			'updated_by'

                        );


                // Manage filter
                if( $filter_data ){
                        $filter_rules  = $this->fs_filter_list();
                        $safe_filter = $this->fsv_validate( $filter_data, $filter_rules );
                        }


                $sv_res = $query->get();


                //$this->f_audit_list(  1); // Audit List Success  

                $msg = $this->fsv_lang('list_ok', ['entity' => 'BusinessRight']);
                return $this->fsv_success( 'list_success', $msg, $sv_res , $query );

                return $dt;
        

        }//fs_list




    // Define DataTable ALLOWED filters
    public function fs_filter_datatable(){
    //......................................................................
    
        return   [

                ];
        }

    // Service DataTables BusinessRight
    public function fs_datatable( $dt_params, $filter=null  ) {
    //............................................................

                $query = BusinessRight::query();
                if($this->org_id) $query->where( 'org_id', $this->org_id );

                $query->select(
			'user_id',
			'org_id',
			'role_id',
			'rights',
			'updated_at',
			'updated_by'

                        );

                // Manage filter
                // . . . 

                $colsToSearch = [ 'name', 'email' ];


                $dt = $this->fsv_dt_core( $query, $dt_params, $colsToSearch);


                //$this->f_audit_list(  1); // Audit List Success  


                return $dt;
                

        }//fs_datatable


}
