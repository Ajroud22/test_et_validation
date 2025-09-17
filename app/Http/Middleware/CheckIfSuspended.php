<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Auth\AuthenticationException;

use Illuminate\Support\Facades\Session;

class CheckIfSuspended
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response{

            if (auth()->check() && auth()->user()->suspended_at) {


                    // Log the user out.
                    auth()->logout();

                    if($request->ajax()){

                            return response()->json(['success' => false, 'message' => 'Account suspended, contact administrator'], 403);
                            }
                    
                    return redirect('login')->with('suspend_error', 'Your account has been suspended.');
                }



        return $next($request);
    }
}
