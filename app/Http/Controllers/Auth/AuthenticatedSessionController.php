<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\ModelsControllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use Illuminate\Validation\ValidationException;

class AuthenticatedSessionController extends Controller
{
    /**
     * Display the login info as JSON (optional).
     */
    public function create(): JsonResponse
    {
        return response()->json([
            'message' => 'Login endpoint. Please POST credentials to authenticate.'
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(Request $request): JsonResponse
    {
        // Validate the request
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        // Find the user by email
        $user = User::where('email', $request->email)->first();

        // Check if user exists and password is correct
        if (!$user || !Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        // Create a token for the user
        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'message' => 'Authentication successful',
            'user' => $user,
            'token' => $token,
            'token_type' => 'Bearer',
        ]);
    }

    /**
     * Alternative store method using LoginRequest (if you prefer to keep the LoginRequest)
     */
    public function storeWithLoginRequest(LoginRequest $request): JsonResponse
    {
        try {
            // Attempt to authenticate
            $request->authenticate();

            // Get the authenticated user
            $user = Auth::user();

            // Double-check that we have a user
            if (!$user) {
                return response()->json([
                    'message' => 'Authentication failed - no user found',
                    'error' => 'User authentication was not successful'
                ], 401);
            }

            // Create a token for the user
            $token = $user->createToken('auth-token')->plainTextToken;

            return response()->json([
                'message' => 'Authentication successful',
                'user' => $user,
                'token' => $token,
                'token_type' => 'Bearer',
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Authentication failed',
                'error' => $e->getMessage()
            ], 401);
        }
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): JsonResponse
    {
        try {
            // Get the current user
            $user = $request->user();

            if (!$user) {
                return response()->json([
                    'message' => 'No authenticated user found'
                ], 401);
            }

            // Revoke the token that was used to authenticate the current request
            $request->user()->currentAccessToken()->delete();

            return response()->json([
                'message' => 'Logged out successfully'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Logout failed',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
