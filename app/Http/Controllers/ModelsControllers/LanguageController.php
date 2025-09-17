<?php

namespace App\Http\Controllers\ModelsControllers;

use App\Models\Language;
use Illuminate\Http\Request;

class LanguageController extends Controller
{
    public function languageIndex()
    {
        return response()->json(Language::all());
    }

    public function languageStore(Request $request)
    {
        $data = $request->validate([
            'langName' => 'required|string|max:255',
        ]);

        $language = Language::create($data);

        return response()->json($language, 201);
    }

    public function languageShow(Language $language)
    {
        return response()->json($language);
    }

    public function languageUpdate(Request $request, Language $language)
    {
        $data = $request->validate([
            'langName' => 'required|string|max:255',
        ]);

        $language->update($data);

        return response()->json($language);
    }

    public function languageDestroy(Language $language)
    {
        $language->delete();

        return response()->json(['message' => 'Language deleted successfully']);
    }
}
