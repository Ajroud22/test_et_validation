<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\View;
use Symfony\Component\HttpFoundation\Response;

class MeasureExecutionTime {

    protected $startTime;

    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next){
        // Record the start time
        $this->startTime = microtime(true);

        return $next($request);
    }

    /**
     * Handle tasks after the response has been sent.
     */
    public function terminate($request, $response){
        // Record the end time
        $endTime = microtime(true);

        // Calculate the execution time
        $executionTime = ($endTime - $this->startTime) ;

        // Log the execution time or handle it as needed
        Log::info('OpenCare page rendered in ' . $executionTime . ' seconds.');

        View::share('page_time', $executionTime);

        // Optionally, add it to the response headers
        // $response->headers->set('X-Execution-Time', $executionTime);
        $response->header('X-Execution-Time', $executionTime);
    }
}
