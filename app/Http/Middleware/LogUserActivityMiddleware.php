<?php

namespace App\Http\Middleware;

use App\Core\XUser;
use Closure;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Request;
use App\Models\ActivityLog;
use Illuminate\Support\Facades\Log;
use Laravel\Sanctum\PersonalAccessToken;
use Throwable;

class LogUserActivityMiddleware
{
    public function handle($request, Closure $next)
    {
        $token = $request->cookie('XSRF-TOKEN');

        if ($token) {
            $accessToken = PersonalAccessToken::findToken($token);
            $user = $accessToken->tokenable;

            if ($user) {
                $request->merge(['user' => $user]);


                $route = Route::current();
                $controllerAction = optional($route->getAction())['controller'] ?? null;
                $controller = null;
                $method = null;

                if ($controllerAction) {
                    [$controller, $method] = explode('@', class_basename($controllerAction));
                }

                $ip = $request->ip();
                $userAgent = $request->header('User-Agent');

                try {
                    $response = $next($request);

                    // SUCCESS LOG
                    ActivityLog::create([
                        'user_id' => $user?->id,
                        'action' => 'Success: ' . ($controller ? "$controller@$method" : $route->getName()),
                        'description' => json_encode([
                            'url' => $request->fullUrl(),
                            'method' => $request->method(),
                            'request' => $request->except(['password', 'password_confirmation']), // exclude sensitive data
                        ]),
                        'ip_address' => $ip,
                        'user_agent' => $userAgent,
                    ]);

                    Log::info(["log : ", "success"]);
                    return $response;
                } catch (Throwable $e) {
                    // FAILURE LOG
                    ActivityLog::create([
                        'user_id' => $user?->id,
                        'action' => 'Failure: ' . ($controller ? "$controller@$method" : $route->getName()),
                        'description' => json_encode([
                            'url' => $request->fullUrl(),
                            'method' => $request->method(),
                            'request' => $request->except(['password', 'password_confirmation']),
                            'error' => $e->getMessage(),
                        ]),
                        'ip_address' => $ip,
                        'user_agent' => $userAgent,
                    ]);

                    throw $e; // rethrow error to let Laravel handle it
                }
            }
        }
    }
}
