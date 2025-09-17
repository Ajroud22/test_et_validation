<?php

namespace App\Http\Controllers\ModelsControllers;

use App\Models\Type;
use Illuminate\Http\Request;

class TypeController extends Controller
{

    public function typeIndex()
    {
        return response()->json(Type::all());
    }

    public function typeStore(Request $request)
    {
        $data = $request->validate([
            'typeName' => 'required|string|max:255',
            'typeDescription' => 'nullable|string',
        ]);

        $type = Type::create($data);

        return response()->json($type, 201);
    }

    public function typeShow(Type $type)
    {
        return response()->json($type);
    }
    public function typeUpdate(Request $request, Type $type)
    {
        $data = $request->validate([
            'typeName' => 'required|string|max:255',
            'typeDescription' => 'nullable|string',
        ]);

        $type->update($data);

        return response()->json($type);
    }
    public function typeDestroy(Type $type)
    {
        $type->delete();

        return response()->json(['message' => 'Type deleted successfully']);
    }
}
