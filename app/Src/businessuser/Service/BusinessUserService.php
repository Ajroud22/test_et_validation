<?php
/* Service <BusinessUserService> - Application Logic & Services Implementation
** Version 2024-05-10 10:02:21
** Copyright NecxTec - All rights reserved
*/

namespace App\Src\security\businessuser\Service;

use Illuminate\Support\Facades\Hash;
use App\Core\ServiceCore;
use App\Core\XApp;
use App\Src\security\businessuser\Model\BusinessUser;
use App\Core\XUser;
use App\Core\XUserRoleScope;
use App\Models\RolePermissions;
use App\Models\User;
use App\Models\UserPermissions;
use Illuminate\Support\Facades\Log;

class BusinessUserService extends ServiceCore
{
        //:::::::::::::::::::::::::::::::::::::::



        public const DOMAIN_ID  = 10000000;
        public const SERVICE_ID = 10001000;
        public const ENTITY_ID  = 10001001;

        public const DOMAIN     = 'security';
        public const SERVICE    = 'businessuser';
        public const ENTITY     = 'BusinessUser';
        public const TABLE      = 'users';
        public const COMPONENET = 'S';



        // Service Get BusinessUser
        public function fs_get($id)
        {
                //...................................................

                $query = BusinessUser::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);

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
                )

                        ->where('id', $id)
                ;


                $sv_obj = $query->first();



                if (!$sv_obj) {
                        $msg = $this->fsv_lang('get_ko', ['entity' => 'BusinessUser', 'id' => $id]);
                        //$this->f_audit_read(  $id,  0); // Audit Read Fail
                        // return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                        return commonApiResponse(true, 'get_ko');
                }

                $sv_res = $sv_obj->toArray();



                return commonApiResponse(false, 'get_ok', $sv_res);
                //$this->f_audit_read(  $id,  1); // Audit Read Success  

                // $msg = $this->fsv_lang('get_ok', ['entity' => 'BusinessUser']);
                // return $this->fsv_success('get_success', $msg, $sv_res, $query);
        } // fs_get


        // Service Get BusinessUser
        public function fs_get_rights($id)
        {
                //...................................................

                $permissions = UserPermissions::where('user_id', $id)->get();

                if (!$permissions) {
                        $msg = $this->fsv_lang('get_ko', ['entity' => 'BusinessUser', 'id' => $id]);
                        //$this->f_audit_read(  $id,  0); // Audit Read Fail
                        // return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                        return commonApiResponse(true, 'get_ko');
                }

                $sv_res = $permissions->toArray();

                $groupedPermissions = [];

                foreach ($sv_res as $permission) {
                        $module = $permission['module'];

                        if (!isset($groupedPermissions[$module])) {
                                $groupedPermissions[$module] = [
                                        'module' => $module,
                                        'permissions' => [],
                                ];
                        }

                        $groupedPermissions[$module]['permissions'][] = $permission;
                }

                // Reindex the array (optional, if you want it to be a normal indexed array)
                $groupedPermissions = array_values($groupedPermissions);

                return commonApiResponse(false, 'get_ok', $groupedPermissions);
        } // fs_get



        // Service Soft Delete BusinessUser
        public function fs_delete($id)
        {
                //...................................................


                $query = BusinessUser::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);

                // Complete model data
                $query->where('id', $id);


                $sv_obj = $query->first();

                if (modelHasAnyRelationData($sv_obj)) {
                        $msg = $this->fsv_lang(XApp::RESSOURCE_USED);
                        return $this->fsv_error($msg, "", /* data */ null, /* query */ $query, 403);
                }

                if (!$sv_obj) {
                        $msg = $this->fsv_lang('delete_ko', ['entity' => 'BusinessUser', 'id' => $id]);
                        $this->f_audit_soft_delete($id,  0); // Audit Soft Delete Fail
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                }

                $sv_obj->delete();
                $sv_res = ''; //$sv_obj->toArray();     

                $this->f_audit_soft_delete($id,  1); // Audit Soft Delete Success
                $this->f_search_soft_delete($id); // Search index for soft delete 

                $msg = $this->fsv_lang('delete_ok', ['entity' => 'BusinessUser']);
                return $this->fsv_success('delete_success', $msg, $sv_res, $query);
        } // fs_delete


        // Service ForceDelete BusinessUser
        public function fs_force_delete($id)
        {
                //...................................................


                $query = BusinessUser::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);

                // Complete model data
                $query->where('id', $id);


                $sv_obj = $query->first();


                if (!$sv_obj) {
                        $msg = $this->fsv_lang('force_delete_ko', ['entity' => 'BusinessUser', 'id' => $id]);
                        $this->f_audit_force_delete($id,  0); // Audit Force Delete Fail
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                }

                $sv_obj->forceDelete();
                $sv_res = ''; //$sv_obj->toArray();     

                $this->f_audit_force_delete($id,  1); // Audit Force Delete Success
                $this->f_search_force_delete($id); // Search index for force delete 


                $msg = $this->fsv_lang('force_delete_ok', ['entity' => 'BusinessUser', 'id' => $id]);
                return $this->fsv_success('delete_success', $msg, $sv_res, $query);
        } // fs_delete


        // Service Restore BusinessUser  
        public function fs_restore_delete($id)
        {
                //...................................................



                $query = BusinessUser::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);

                // Complete model data
                $query->where('id', $id);


                $sv_obj = $query->first();


                if (!$sv_obj) {
                        $msg = $this->fsv_lang('restore_ko', ['entity' => 'BusinessUser', 'id' => $id]);
                        $this->f_audit_restore_delete($id,  0); // Audit Restore Delete Fail
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                }

                $sv_obj->restore(); //restoreQuietly();
                $sv_res = ''; //$sv_obj->toArray();     

                $this->f_audit_restore_delete($id,  1); // Audit Restore Delete Success  
                $this->f_search_restore_delete($id); // Search index for restore delete 

                $msg = $this->fsv_lang('restore_ok', ['entity' => 'BusinessUser', 'id' => $id]);
                return $this->fsv_success('delete_success', $msg, $sv_res, $query);
        } // fs_delete

        // Define Create model ALLOWED data
        public function fs_data_create()
        {
                //......................................................................

                return   [
                        'name'         => 'required|string',
                        'suborg_id'    => 'nullable|int',
                        'username'     => 'required|string|unique:users',
                        'role_id'      => 'required|int',
                        'email'        => 'required|email|unique:users',
                        'password'     => 'required|string|confirmed|max:288|min:8',
                ];
        }

        // Define state model ALLOWED data
        public function fs_data_state()
        {
                //......................................................................

                return   [
                        'user_id'      => 'required|int',
                ];
        }

        // Define state model ALLOWED data
        public function fs_data_update_lang()
        {
                //......................................................................

                return   [
                        'lang'      => 'required|string',
                ];
        }


        // Service Create BusinessUser
        public function fs_create($safe_data)
        {
                //...................................................


                // // map service data to model ALLOWED data
                // $sv_rules  = $this->fsv_data_create();

                // // validation & get safe data (Exception if validation error)
                // $safe_data = $this->fsv_validate($sv_data, $sv_rules);

                // Set initial Password and State for user
                $safe_data['password']  = Hash::make($safe_data['password']);
                $safe_data['state']     = XUser::USER_STATE_ACTIVE;

                $safe_data['created_at'] = $this->fnow();
                $safe_data['created_by'] = $this->user_id;
                $safe_data['updated_at'] = $this->fnow();
                $safe_data['updated_by'] = $this->user_id;

                // Complete model data
                //$safe_data['lifecycle'] = 1;

                // Attach to org_id
                $safe_data['org_id'] = isset($this->org_id) && $this->org_id > 0 ? $this->org_id : 0;
                $safe_data['suborg_id'] = isset($safe_data['suborg_id']) && $safe_data['suborg_id'] > 0 ? $safe_data['suborg_id'] : 0;

                BusinessUser::unguard();
                $sv_obj = BusinessUser::create($safe_data);
                BusinessUser::reguard();

                if ($safe_data['role_id']) {
                        // $rolePermissions = XUserRoleScope::getRolePermissions($safe_data['role_id']);
                        $rolePermissions = RolePermissions::where('role_id', $safe_data['role_id'])->get();
                        foreach ($rolePermissions as $key => $permission) {
                                UserPermissions::create([
                                        'user_id' => $sv_obj->id,
                                        ...$permission->toArray()
                                ]);
                        }
                }

                $sv_res = $sv_obj->toArray();

                $this->f_audit_create($sv_obj->id,  1); // Audit Create Success {"cfg":"CUD","C":1,"U":1,"D":1}
                // $this->f_search_create($sv_obj->id, $safe_data["name"]); // Search index for create 

                $msg = $this->fsv_lang('create_ok', ['entity' => 'BusinessUser']);
                return $this->fsv_success('create_success', $msg, $sv_res /* , $query */);
        } //fs_create


        // Service state BusinessUser
        public function fs_state($sv_data)
        {
                //...................................................
                $user = User::findOrFail($sv_data['user_id']);

                if ($user->state == XUser::USER_STATE_ACTIVE) {
                        $sv_userActivation = new UserSuspensionService();
                        return $sv_userActivation->fs_create($sv_data, $user);
                        return $this->fsv_success('create_success', "suspend_ok" /* , $query */);
                } else if ($user->state == XUser::USER_STATE_SUSPENDED) {
                        $sv_userActivation = new UserActivationService();
                        return $sv_userActivation->fs_create($sv_data, $user);
                        return $this->fsv_success('create_success', "active_ok" /* , $query */);
                }
        } //state

        // Define Update model ALLOWED data
        public function fs_data_update()
        {
                //......................................................................
                $id = request('id');

                return   [
                        'suborg_id'                      => 'nullable|integer',
                        // 'role_id'                        => 'required|integer',
                        'name'         => 'required|string',
                        'username'     => 'required|string|unique:users,username,' . $id,
                        'email'        => 'required|email|unique:users,email,' . $id,
                        'password'     => 'nullable|string|confirmed|max:288|min:8',
                        //'state'                          => 'required|integer'
                ];
        }

        // Service Update BusinessUser
        public function fs_update($id, $safe_data)/* : User  */
        {
                //...................................................

                // Log::info(["data" => $sv_data]);

                // // map service data to model ALLOWED data
                // $sv_rules  = $this->fsv_data_update($id);

                // // validation & get safe data (Exception if validation error)
                // $safe_data = $this->fsv_validate($sv_data, $sv_rules);

                // Complete model data

                $safe_data['updated_at'] = $this->fnow();
                $safe_data['updated_by'] = $this->user_id;
                if (isset($safe_data['password']) && $safe_data['password'] != "") {
                        $safe_data['password']  = Hash::make($safe_data['password']);
                }
                if ($safe_data['password'] == "") {
                        unset($safe_data['password']);
                }

                $query = BusinessUser::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);
                $sv_obj = $query->where('id', $id)->first();
                if (!$sv_obj) {
                        $msg = $this->fsv_lang('update_ko', ['entity' => 'BusinessUser', 'id' => $id]);
                        $this->f_audit_update($id,  0);
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                }

                $safe_data['suborg_id'] = isset($safe_data['suborg_id']) && $safe_data['suborg_id'] > 0 ? $safe_data['suborg_id'] : 0;

                BusinessUser::unguard();
                $sv_obj->update($safe_data);
                BusinessUser::reguard();

                $sv_res = $sv_obj->toArray();

                $this->f_audit_update($id,  1); // Audit Update Success  
                $this->f_search_update($id, $safe_data["name"]); // Search index for update 

                $msg = $this->fsv_lang('update_ok', ['entity' => 'BusinessUser', 'id' => $id]);
                return $this->fsv_success('update_success', $msg, $sv_res, $query);
        } //fs_update

        // Service Update BusinessUser
        public function fs_update_lang($username, $sv_data)/* : User  */
        {
                //...................................................

                // map service data to model ALLOWED data
                $sv_rules  = $this->fs_data_update_lang();

                // validation & get safe data (Exception if validation error)
                $safe_data = $this->fsv_validate($sv_data, $sv_rules);

                // Complete model data

                $safe_data['updated_at'] = $this->fnow();
                $safe_data['updated_by'] = $this->user_id;

                $query = BusinessUser::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);
                $sv_obj = $query->where('username', $username)->first();
                if (!$sv_obj) {
                        $msg = $this->fsv_lang('update_ko', ['entity' => 'BusinessUser', 'id' => $username]);
                        $this->f_audit_update($username,  0);
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                }

                BusinessUser::unguard();
                $sv_obj->update($safe_data);
                BusinessUser::reguard();

                $sv_res = $sv_obj->toArray();

                $msg = $this->fsv_lang('update_ok', ['entity' => 'BusinessUser', 'username' => $username]);
                return $this->fsv_success('update_success', $msg, $sv_res, $query);
        } //fs_update


        // Define Update model ALLOWED data
        public function fs_data_update_rights()
        {
                //......................................................................
                $id = request('id');

                return   [
                        'suborg_id'                      => 'nullable|integer',
                        // 'role_id'                        => 'required|integer',
                        'name'         => 'required|string',
                        'username'     => 'required|string|unique:users,username,' . $id,
                        'email'        => 'required|email|unique:users,email,' . $id,
                        'password'     => 'nullable|string|confirmed|max:288|min:8',
                        //'state'                          => 'required|integer'
                ];
        }

        // Service Update BusinessUser
        public function fs_update_rights($id, $safe_data)/* : User  */
        {
                //...................................................

                foreach ($safe_data['data'] as $key => $right) {
                        Log::info(["right", $safe_data]);
                        foreach ($right["permissions"] as $key => $permission) {
                                $userPermission = UserPermissions::find(
                                        is_array($permission) ? $permission['id'] : $permission->id
                                );

                                if ($userPermission) {
                                        $data = is_array($permission) ? $permission : $permission->toArray();
                                        $userPermission->fill($data);
                                        $userPermission->save();
                                }
                        }
                }

                $this->f_audit_update($id,  1); // Audit Update Success  
                $this->f_search_update($id, "update right error"); // Search index for update 

                $msg = $this->fsv_lang('update_ok', ['entity' => 'BusinessUser', 'id' => $id]);
                return $this->fsv_success('update_success', $msg, []);
        } //fs_update_rights


        // Define List ALLOWED filters
        public function fs_filter_list()
        {
                //......................................................................

                return  [
                        'role_id'               => 'int',
                        'state'               => 'int',
                ];
        } //fs_filter_list


        // Service List BusinessUser
        public function fs_list($filter_data = null)
        {
                //............................................................

                $expand_org = 0;
                // Manage filter
                if ($filter != null && isset($filter['expand_org']) &&  $filter['expand_org'] == 1) {
                        $expand_org = 1;
                }


                $tb = $this::TABLE . '.';

                $query = BusinessUser::query();
                if ($this->org_id != null) $query->where('users.org_id', $this->org_id);

                $query->join('user_role', 'users.role_id', '=', 'user_role.id');

                if ($expand_org == 1)
                        $query->leftJoin('org_entity', 'users.org_id', '=', 'org_entity.id');

                $query->select(
                        'users.id',
                        'users.org_id',
                        'users.suborg_id',
                        'users.role_id',
                        'users.name',
                        'users.username',
                        'users.email',

                        'user_role.name as role_name',
                        //$tb.'user_role.desc as role_desc', 

                        ($expand_org == 1 ? 'org_entity.name as org_name' : 'users.org_id'),
                        ($expand_org == 1 ? 'org_entity.country_code as org_country_code' : 'users.org_id'),
                        ($expand_org == 1 ? 'org_entity.locale as org_locale' : 'users.org_id'),
                        ($expand_org == 1 ? 'org_entity.ref_currency as org_ref_currency' : 'users.org_id'),

                        //'users.email_verified_at',
                        //'users.password',
                        //'users.api_token',
                        //'users.remember_token',
                        //'users.suspended_at',
                        'users.state',
                        'users.updated_at',
                        //'users.updated_by'

                );


                // . . . 

                $colsToSearch = ['name', 'username', 'email'];


                $dt = $this->fsv_dt_core($query, $dt_params, $colsToSearch);


                $this->f_audit_list(1); // Audit List Success  


                $msg = $this->fsv_lang('list_ok', ['entity' => 'BusinessUser']);
                return $this->fsv_success('dt_success', $msg, $dt, $query);
                //return $dt;

                $sv_res = BusinessUser::where("org_id", $this->org_id)->get([
                        'id',
                        'org_id',
                        'suborg_id',
                        'role_id',
                        'name',
                        'username',
                        'email',
                        'state',
                ]);

                $msg = $this->fsv_lang('list_ok', ['entity' => 'BusinessUser']);
                return $this->fsv_success('list_success', $msg, $sv_res);
        } //fs_list




        // Define DataTable ALLOWED filters
        public function fs_filter_datatable()
        {
                //......................................................................

                return  [
                        'role_id'               => 'int',
                        'state'               => 'int',
                        'expand_org'               => 'int',
                ];
        }

        // Service DataTables BusinessUser
        public function fs_datatable($dt_params, $filter = null)
        {
                //............................................................

                $expand_org = 0;
                // Manage filter
                if ($filter != null && isset($filter['expand_org']) &&  $filter['expand_org'] == 1) {
                        $expand_org = 1;
                }


                $tb = $this::TABLE . '.';

                $query = BusinessUser::query();
                if ($this->org_id != null) $query->where('users.org_id', $this->org_id);

                $query->join('user_role', 'users.role_id', '=', 'user_role.id');

                if ($expand_org == 1)
                        $query->leftJoin('org_entity', 'users.org_id', '=', 'org_entity.id');

                $query->select(
                        'users.id',
                        'users.org_id',
                        'users.suborg_id',
                        'users.role_id',
                        'users.name',
                        'users.username',
                        'users.email',

                        'user_role.name as role_name',
                        //$tb.'user_role.desc as role_desc', 

                        ($expand_org == 1 ? 'org_entity.name as org_name' : 'users.org_id'),
                        ($expand_org == 1 ? 'org_entity.country_code as org_country_code' : 'users.org_id'),
                        ($expand_org == 1 ? 'org_entity.locale as org_locale' : 'users.org_id'),
                        ($expand_org == 1 ? 'org_entity.ref_currency as org_ref_currency' : 'users.org_id'),

                        //'users.email_verified_at',
                        //'users.password',
                        //'users.api_token',
                        //'users.remember_token',
                        //'users.suspended_at',
                        'users.state',
                        'users.updated_at',
                        //'users.updated_by'

                );


                // . . . 

                $colsToSearch = ['name', 'username', 'email'];


                $dt = $this->fsv_dt_core($query, $dt_params, $colsToSearch);


                $this->f_audit_list(1); // Audit List Success  


                $msg = $this->fsv_lang('list_ok', ['entity' => 'BusinessUser']);
                return $this->fsv_success('dt_success', $msg, $dt, $query);
                //return $dt;


        } //fs_datatable




        /*
=================================================================================
*/




        // Service Suspend BusinessUser
        public function _fs_activate($userId)
        {
                //............................................................

                $entity_resource_id = 3001010;
                $query = BusinessUser::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);
                $sv_user = $query->where('id', $userId)->first();
                if (!$sv_user) {
                        $msg = $this->fsv_lang('user_activate_ko', ['entity' => 'BusinessUser', 'id' => $userId]);
                        $this->f_audit_create($userId,  0, $entity_resource_id); // Audit Update Fail
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                }


                if ($sv_user->username == $this::USER_MASTER)
                        return $this->fc_response(['success' => false, 'message' => 'Suspend not authorized'], 403);

                if ($sv_user->username != $this::USER_MASTER && $sv_user->username == $this::USER_SUPER_ADMIN)
                        return $this->fc_response(['success' => false, 'message' => 'Superadmin suspend not authorized'], 403);


                $sv_user->suspended_at = null;
                $sv_user->state = XUser::USER_STATE_ACTIVE;
                $sv_user->save();

                $sv_res = $sv_user->toArray();

                $this->f_audit_create($userId,  1, $entity_resource_id); // Audit Update Fail

                $msg = $this->fsv_lang('user_activate_ok', ['entity' => 'BusinessUser']);
                return $this->fsv_success('user_activate_success', $msg, $sv_res, $query);
        }


        // Service Suspend BusinessUser
        public function _fs_suspend($userId)
        {
                //............................................................

                $entity_resource_id = 3001011;
                $query = BusinessUser::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);

                $query->select('id', 'state', 'suspended_at');
                $sv_user = $query->where('id', $userId)->first();
                if (!$sv_user) {
                        $msg = $this->fsv_lang('user_suspend_ko', ['entity' => 'BusinessUser', 'id' => $userId]);
                        $this->f_audit_create($userId,  0, $entity_resource_id); // Audit Update Fail
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                }


                if ($sv_user->username == $this::USER_MASTER)
                        return $this->fc_response(['success' => false, 'message' => 'Suspend not authorized'], 403);

                if ($sv_user->username != $this::USER_MASTER && $sv_user->username == $this::USER_SUPER_ADMIN)
                        return $this->fc_response(['success' => false, 'message' => 'Superadmin suspend not authorized'], 403);


                $sv_user->suspended_at = now();
                $sv_user->state = XUser::USER_STATE_SUSPENDED;
                $sv_user->save();

                $sv_res = $sv_user->toArray();

                $this->f_audit_create($userId,  1, $entity_resource_id); // Audit Update Fail

                $msg = $this->fsv_lang('user_suspend_ok', ['entity' => 'BusinessUser']);
                return $this->fsv_success('user_suspend_success', $msg, $sv_res, $query);
        }


        // Service Change Password by Admin BusinessUser
        public function fs_change_password_by_admin($userId)
        {
                //............................................................

                $entity_resource_id = 3001005;
                $query = BusinessUser::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);
                $sv_user = $query->where('id', $userId)->first();
                if (!$sv_user) {
                        $msg = $this->fsv_lang('update_ko', ['entity' => 'BusinessUser', 'id' => $userId]);
                        $this->f_audit_update($userId,  0, $entity_resource_id); // Audit Update Fail
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                }
        }

        // Service Change Password by UserProfile BusinessUser
        public function fs_change_password_by_self($userId)
        {
                //............................................................

                $entity_resource_id = 3001006;
                $query = BusinessUser::query();
                if ($this->org_id) $query->where('org_id', $this->org_id);
                $sv_user = $query->where('id', $userId)->first();
                if (!$sv_user) {
                        $msg = $this->fsv_lang('update_ko', ['entity' => 'BusinessUser', 'id' => $userId]);
                        $this->f_audit_update($userId,  0,); // Audit Update Fail
                        return $this->fsv_error(XApp::ERR_RES_NOT_FOUND, $msg, /* data */ null, /* query */ $query);
                }
        }


        #####################################################################################################################################
        ############################################################## Updated Functions ####################################################
        #####################################################################################################################################

        // Service DataTables BusinessUser
        public function getBusinessUsers($dt_params, $filter = null)
        {
                //............................................................

                $expand_org = 0;
                // Manage filter
                if ($filter != null && isset($filter['expand_org']) &&  $filter['expand_org'] == 1) {
                        $expand_org = 1;
                }

                if (!$dt_params['paginated']) {
                        $query = BusinessUser::query();
                        if ($this->org_id) $query->where('org_id', $this->org_id);
                        $query->with('businessRole');
                        $data = $query->get();
                        return commonApiResponse(false, 'dt_success', $data);
                } else {
                        $query = BusinessUser::query();
                        // Sorting
                        if ($dt_params['order_by'] && $dt_params['order_type']) {

                                $query->orderBy($dt_params['order_by'], $dt_params['order_type']);
                        }
                        $query->with('businessRole');
                        // Pagination
                        $qr_result = $query->paginate($dt_params['rows_per_page']);
                        // return $qr_result->currentPage();
                        return commonApiResponse(false, 'dt_success', $qr_result->items(), $qr_result->currentPage(), $qr_result->lastPage(), $qr_result->perPage(), $qr_result->total());
                }
        } //fs_datatable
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
                        $query = BusinessUser::query();
                        if ($this->org_id) $query->where('org_id', $this->org_id);
                        $query->with('businessRole');
                        $data = $query->get();
                        return commonApiResponse(false, 'dt_success', $data);
                } else {
                        $query = BusinessUser::query();
                        if ($this->org_id) $query->where('org_id', $this->org_id);
                        // Sorting
                        if ($dt_params['order_by'] && $dt_params['order_type']) {

                                $query->orderBy($dt_params['order_by'], $dt_params['order_type']);
                        }
                        // Searching
                        if (!empty($dt_params['search'])) {
                                $searchTerm = $dt_params['search'];

                                $query->where(function ($q) use ($searchTerm, $dt_params) {
                                        // Get list of searchable fields
                                        $searchableFields = !empty($dt_params['searchable'])
                                                ? explode(',', $dt_params['searchable'])
                                                : (new BusinessUser())->getFillable(); // fallback: all fields

                                        foreach ($searchableFields as $field) {
                                                $q->orWhere($field, 'LIKE', '%' . $searchTerm . '%');
                                        }
                                });
                        }
                        $query->where('id', "!=", $this->user_id);

                        $query->with('businessRole');
                        // Pagination
                        $qr_result = $query->paginate($dt_params['rows_per_page']);
                        // return $qr_result->currentPage();
                        return commonApiResponse(false, 'dt_success', $qr_result->items(), $qr_result->currentPage(), $qr_result->lastPage(), $qr_result->perPage(), $qr_result->total());
                }
        } //fs_datatable
        // Service DataTables BusinessUser
        public function fs_paginatedDataRoot($dt_params, $filter = null)
        {
                //............................................................

                $expand_org = 0;
                // Manage filter
                if ($filter != null && isset($filter['expand_org']) &&  $filter['expand_org'] == 1) {
                        $expand_org = 1;
                }

                if (!$dt_params['paginated']) {
                        $data = BusinessUser::whereIn("role_id", [XUser::ROLE_BUSINESS_ADMIN, XUser::ROLE_GLOBAL_ADMIN])->with(['businessRole', 'entity'])->get();
                        return commonApiResponse(false, 'dt_success', $data);
                } else {
                        $query = BusinessUser::query();
                        if ($this->org_id) $query->where('org_id', $this->org_id);
                        // Sorting
                        if ($dt_params['order_by'] && $dt_params['order_type']) {

                                $query->orderBy($dt_params['order_by'], $dt_params['order_type']);
                        }
                        $query->whereIn("role_id", [XUser::ROLE_BUSINESS_ADMIN, XUser::ROLE_GLOBAL_ADMIN]);
                        $query->where('id', "<>", $this->user_id);
                        $query->with(['businessRole', 'entity']);
                        // Pagination
                        $qr_result = $query->paginate($dt_params['rows_per_page']);
                        // return $qr_result->currentPage();
                        return commonApiResponse(false, 'dt_success', $qr_result->items(), $qr_result->currentPage(), $qr_result->lastPage(), $qr_result->perPage(), $qr_result->total());
                }
        } //fs_datatable
}
