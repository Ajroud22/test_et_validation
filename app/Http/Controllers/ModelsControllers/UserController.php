<?php

namespace App\Http\Controllers\ModelsControllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    //  Get all users
    public function index()
    {
        return response()->json(User::with('company')->get());
    }

    // ✅ Get one user
    public function show(User $user)
    {
        $user->load('company');
        return response()->json($user);
    }

    // Create new user
    public function store(Request $request)
    {
        $validated = $request->validate([
            'username' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:6',
            'role' => 'required|string',
            'canCreate' => 'boolean',
            'companyId' => 'nullable|exists:companies,companyId',
        ]);

        $validated['password'] = Hash::make($validated['password']);

        $user = User::create($validated);

        return response()->json(['message' => 'User created', 'user' => $user], 201);
    }

    //  Full update
    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'username' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $user->userId . ',userId',
            'password' => 'sometimes|string|min:6',
            'role' => 'sometimes|string',
            'canCreate' => 'sometimes|boolean',
            'companyId' => 'nullable|exists:companies,companyId',
        ]);

        if (isset($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        }

        $user->update($validated);

        return response()->json(['message' => 'User updated', 'user' => $user]);
    }

    // Partial update (e.g., toggle canCreate)
    public function updatePartial(Request $request, User $user)
    {
        $validated = $request->validate([
            'canCreate' => 'sometimes|boolean',
            'role' => 'sometimes|string',
        ]);

        $user->update($validated);

        return response()->json(['message' => 'User partially updated', 'user' => $user]);
    }

    //  Delete user
    public function destroy(User $user)
    {
        $user->delete();

        return response()->json(['message' => 'User deleted']);
    }
}
