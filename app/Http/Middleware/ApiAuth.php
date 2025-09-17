<?php

namespace App\Http\Middleware;

use App\Core\XUser;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cookie;
use Illuminate\Support\Facades\Log;
use Laravel\Sanctum\PersonalAccessToken;
use Symfony\Component\HttpFoundation\Response;

class ApiAuth
{
    public function handle(Request $request, Closure $next)
    {
        try {
            $token = $request->cookie('XSRF-TOKEN');
            if ($token) {
                $accessToken = PersonalAccessToken::findToken($token);
                $user = $accessToken->tokenable;

                if ($user) {
                    $request->merge(['user' => $user]);
                    if ($user->role->id === XUser::ROLE_GLOBAL_ADMIN) {
                        $orgId = decrypt(request()->cookie('ENT'));
                        if ($orgId) $request->merge(['orgId' => $orgId > 0 ? $orgId : null]);
                    } else {
                        $orgId = decrypt(request()->cookie('ENT'));
                        $request->merge(['orgId' => $orgId]);
                    }
                    $locale = $user->lang ?? config('app.locale');

                    App::setLocale($locale);
                    return $next($request);
                }
            } else {
                return $this->forceLogout($request);
            }
        } catch (\Exception $e) {
            return $this->forceLogout($request);
        }
    }

    public function forceLogout($request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return response()->json(['message' => 'Not Authorized'], Response::HTTP_UNAUTHORIZED)
            ->cookie(Cookie::forget('ENT'))
            ->cookie(Cookie::forget('XSRF-TOKEN'));
    }
}
