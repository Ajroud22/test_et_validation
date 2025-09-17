<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
class CheckUserRole
{

    public function handle($request, Closure $next, ...$roles)
    {
        $user_role = Auth::user()->role_id;
        $role_found = ( true == in_array($user_role, $roles) ) ;

        if(0){// Debug route
                $route = $request->route();
                $routeName = $route->getName();
                $routeAction = Route::currentRouteAction();
                echo "<br>Middleware [<b>CheckRole</b>] from route <u>{$routeName}</u> (Found:$role_found [$user_role]) with parameter (role): " . json_encode( $roles ); 
                //exit;
                }
        
        

        if ( $role_found /* $user && in_array($user->role_id, $roles) */) {
                return $next($request);
                }


        //echo "<br>Middleware FAIL [<b>CheckRole</b>] from route <u>{$routeName}</u> (Found:$role_found [$user_role]) with parameter (role): " . json_encode( $roles ); //exit;

        // Optionally, redirect or abort the request
        return redirect('/')
                    //->route('home-redirect')
                    //->middleware(['auth', 'check.suspended'])
                    //->with('error', 'Unauthorized access.')
        ;
    }



}
 