<?php

namespace App\Http\Controllers\ModelsControllers;

use App\Models\Variable;
use Illuminate\Http\Request;

class VariableController extends Controller
{
    public function index()
    {
        return response()->json(Variable::all());
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'varKey' => 'required|string|max:255',
            'varDescription' => 'nullable|string',
            'variableType' => 'required|string|in:text,date,number,email,phone',
        ]);

        $variable = Variable::create($data);

        return response()->json($variable, 201);
    }

    public function show(Variable $variable)
    {
        return response()->json($variable);
    }

    public function update(Request $request, Variable $variable)
    {
        $data = $request->validate([
            'varKey' => 'required|string|max:255',
            'varDescription' => 'nullable|string',
            'variableType' => 'required|string|in:text,date,number,email,phone',
        ]);

        $variable->update($data);

        return response()->json($variable);
    }

    public function destroy(Variable $variable)
    {
        $variable->delete();

        return response()->json(['message' => 'Variable deleted successfully']);
    }
}
