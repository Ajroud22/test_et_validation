<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Laravel\Sanctum\PersonalAccessToken;

class CheckPermission
{
    public function handle(Request $request, Closure $next, $module, $functionality, $action)
    {
        $token = $request->cookie('XSRF-TOKEN');
        if ($token) {
            $accessToken = PersonalAccessToken::findToken($token);
            $user = $accessToken->tokenable;

            if ($user) {
                if (!$user || !$user->hasPermission($module, $functionality, $action)) {
                    abort(403, 'Unauthorized.');
                }
                return $next($request);
            }
        }
    }
}
