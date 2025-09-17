<?php

namespace App\Http\Controllers\ModelsControllers;

use App\Models\Company;
use App\Models\GeneratedDocument;
use App\Models\Document;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CompanyController extends Controller
{
    public function index()
    {
        return response()->json(Company::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'companyName' => 'required|string|max:255',
            'companyDescription' => 'nullable|string',
        ]);

        $company = Company::create($validated);

        return response()->json($company, 201);
    }

    public function show(Company $company)
    {
        return response()->json($company);
    }

    public function update(Request $request, Company $company)
    {
        $validated = $request->validate([
            'companyName' => 'sometimes|required|string|max:255',
            'companyDescription' => 'nullable|string',
        ]);

        $company->update($validated);

        return response()->json($company);
    }

    public function destroy(Company $company)
    {
        $company->delete();

        return response()->json(['message' => 'Company deleted successfully']);
    }

    /**
     * Get documents related to authenticated user's company.
     */
    public function myCompanyDocuments()
    {
        $user = Auth::user();

        if (!$user || !$user->companyId) {
            return response()->json(['error' => 'No company associated with your account.'], 403);
        }

        $documents = Document::where('companyId', $user->companyId)
            ->where('isValidated', true)
            ->where('isActivated', true)
            ->get();

        return response()->json($documents);
    }
    public function myCompanyGeneratedDocuments()
    {
        $user = Auth::user();

        if (!$user || !$user->companyId) {
            return response()->json(['error' => 'No company associated with your account.'], 403);
        }

        $generatedDocs = GeneratedDocument::with('template')
            ->whereHas('template', function ($q) use ($user) {
                $q->where('companyId', $user->companyId);
            })
            ->get();

        return response()->json($generatedDocs);
    }



    /**
     * Delete a document of the company.
     */
    public function destroyDocument($docId)
    {
        $user = Auth::user();

        if (!$user || !$user->companyId) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $document = Document::where('docId', $docId)
            ->where('companyId', $user->companyId)
            ->first();

        if (!$document) {
            return response()->json(['error' => 'Document not found or unauthorized'], 404);
        }

        $document->delete();

        return response()->json(['message' => 'Document deleted successfully']);
    }
    public function destroyGeneratedDocument($id)
    {
        $user = Auth::user();

        if (!$user || !$user->companyId) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $generatedDoc = GeneratedDocument::with('template')->find($id);

        if (!$generatedDoc) {
            return response()->json(['error' => 'Generated document not found'], 404);
        }

        if (!$generatedDoc->template || $generatedDoc->template->companyId !== $user->companyId) {
            return response()->json(['error' => 'Unauthorized to delete this document'], 403);
        }

        $generatedDoc->delete();

        return response()->json(['message' => 'Generated document deleted successfully']);
    }

}
