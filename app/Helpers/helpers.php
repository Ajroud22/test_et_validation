<?php

if (!function_exists('commonApiResponse')) {
    function commonApiResponse(
        $_error = false,
        $_msg = '',
        $_data = null,
        $_currentPage = null,
        $_lastPage = null,
        $_perPage = null,
        $_total = null
    ) {
        $resp = array('success' => true);

        if ($_error)             $resp['error']              = $_error;
        if ($_msg)              $resp['message']           = $_msg;
        $resp['data']              = $_data != null ? $_data : [];
        if ($_currentPage)      $resp['currentPage']       = $_currentPage;
        if ($_lastPage)         $resp['lastPage']          = $_lastPage;
        if ($_perPage)          $resp['perPage']           = $_perPage;
        if ($_total)            $resp['total']             = $_total;

        return $resp;
    } //commonApiResponse
}

if (!function_exists('commonApiErrorResponse')) {
    function commonApiErrorResponse(
        $_msg = '',
        $_data = null,
        $_errors = null,
        $_code = 400,
    ) {
        $resp = array('success' => false);

        $resp['error']              = true;
        if ($_msg)                  $resp['message']           = $_msg;
        $resp['data']               = $_data != null ? $_data : [];
        $resp['errors']             = $_errors != null ? $_errors : [];

        return response()->json($resp, $_code);
    } //commonApiErrorResponse
}


if (!function_exists('modelHasAnyRelationData')) {
    function modelHasAnyRelationData(\Illuminate\Database\Eloquent\Model $model)
    {
        $class = new \ReflectionClass($model);

        foreach ($class->getMethods(\ReflectionMethod::IS_PUBLIC) as $method) {
            if ($method->class !== $class->getName()) {
                continue;
            }

            if ($method->getNumberOfParameters() > 0) {
                continue;
            }

            try {
                $return = $method->invoke($model);

                if ($return instanceof \Illuminate\Database\Eloquent\Relations\Relation) {
                    if ($return->exists()) {
                        return true;
                    }
                }
            } catch (\Throwable $e) {
                continue;
            }
        }

        return false;
    }
}


if (!function_exists('getPersonAge')) {
    function getPersonAge($birthDate)
    {
        // $age = now()->diffInYears($birthDate);
        return Carbon::parse($birthDate)->age;
    }
}
