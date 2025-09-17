<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SetLocaleMiddleware
{
    /**
     * Handle an incoming request.
     * Manage Local Setup for application
     * --- Web  : check locale from coockies
     * --- Ajax : check locale from header
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response{



        // Case of Ajax Request: Get Local from Request Headers
        if ( $request->ajax() ){

                if( $request->hasHeader('Accept-Language') ) {
                    app()->setLocale($request->header('Accept-Language'));
                    }
            }
        


        // Case of Web Request: Get Local from coockies
        else{

            app()->setLocale( $request->cookie('locale', config('app.locale')) );
            }




        return $next($request);
    }
}
