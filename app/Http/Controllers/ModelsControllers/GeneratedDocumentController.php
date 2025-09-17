<?php

namespace App\Http\Controllers\ModelsControllers;

use App\Models\Document;
use App\Models\GeneratedDocument;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Log;

class GeneratedDocumentController extends Controller
{
    public function apiIndex()
    {
        $generatedDocuments = GeneratedDocument::with('template', 'user')->paginate(10);
        return response()->json($generatedDocuments);
    }

    public function apiShow(GeneratedDocument $generatedDocument)
    {
        $generatedDocument->load('template', 'user');
        return response()->json($generatedDocument);
    }

    public function apiStore(Request $request)
    {
        $documentId = $request->input('docId');
        $document = Document::findOrFail($documentId);

        if (!empty($document->variable_assignments) && !empty($document->extracted_variables)) {
            $rules = [];
            foreach ($document->variable_assignments as $assignment) {
                $extractedVarName = $assignment['extractedVarName'];
                $varType = $assignment['assignedVarType'];

                switch ($varType) {
                    case 'date':
                        $rules[$extractedVarName] = 'required|date';
                        break;
                    case 'number':
                        $rules[$extractedVarName] = 'required|numeric';
                        break;
                    case 'email':
                        $rules[$extractedVarName] = 'required|email';
                        break;
                    case 'phone':
                        $rules[$extractedVarName] = ['required', 'regex:/^\+?[0-9\s\-]{7,15}$/'];
                        break;
                    case 'text':
                    default:
                        $rules[$extractedVarName] = 'required|string';
                        break;
                }
            }

            $data = $request->validate($rules);

            $content = $document->content;
            foreach ($document->variable_assignments as $assignment) {
                $extractedVarName = $assignment['extractedVarName'];
                $value = $data[$extractedVarName] ?? '';

                // Apply type-specific formatting
                $formattedValue = $this->formatVariableValue($value, $assignment['assignedVarType']);

                // Replace using the extracted variable name pattern
                $content = str_replace('{{'.$extractedVarName.'}}', $formattedValue, $content);
            }
        } else {
            $variables = $document->variables->pluck('varKey')->map(fn($key) => \Illuminate\Support\Str::slug($key, '_'))->toArray();

            $rules = [];
            foreach ($document->variables as $variable) {
                $slug = \Illuminate\Support\Str::slug($variable->varKey, '_');
                switch ($variable->variableType) {
                    case 'date':
                        $rules[$slug] = 'required|date';
                        break;
                    case 'number':
                        $rules[$slug] = 'required|numeric';
                        break;
                    case 'email':
                        $rules[$slug] = 'required|email';
                        break;
                    case 'phone':
                        $rules[$slug] = ['required', 'regex:/^\+?[0-9\s\-]{7,15}$/'];
                        break;
                    case 'text':
                    default:
                        $rules[$slug] = 'required|string';
                        break;
                }
            }

            $data = $request->validate($rules);

            $content = $document->content;
            foreach ($document->variables as $variable) {
                $slug = \Illuminate\Support\Str::slug($variable->varKey, '_');
                $value = $data[$slug] ?? '';
                $content = str_replace('{{'.$variable->varKey.'}}', $value, $content);
            }
        }

        $generated = GeneratedDocument::create([
            'template_id' => $document->docId,
            'user_id' => auth()->id(),
            'variables' => $data,
            'content' => $content,
            'createdBy' => auth()->id(),
        ]);

        return response()->json($generated, 201);
    }

    public function apiUpdate(Request $request, GeneratedDocument $generatedDocument)
    {
        $document = $generatedDocument->template;

        // Use the new variable assignment system if available
        if (!empty($document->variable_assignments) && !empty($document->extracted_variables)) {
            // New system: use extracted variables and their assignments
            $rules = [];
            foreach ($document->variable_assignments as $assignment) {
                $extractedVarName = $assignment['extractedVarName'];
                $varType = $assignment['assignedVarType'];

                switch ($varType) {
                    case 'date':
                        $rules[$extractedVarName] = 'required|date';
                        break;
                    case 'number':
                        $rules[$extractedVarName] = 'required|numeric';
                        break;
                    case 'email':
                        $rules[$extractedVarName] = 'required|email';
                        break;
                    case 'phone':
                        $rules[$extractedVarName] = ['required', 'regex:/^\+?[0-9\s\-]{7,15}$/'];
                        break;
                    case 'text':
                    default:
                        $rules[$extractedVarName] = 'required|string';
                        break;
                }
            }

            $data = $request->validate($rules);

            // Replace variables in content using extracted variable names
            $content = $document->content;
            foreach ($document->variable_assignments as $assignment) {
                $extractedVarName = $assignment['extractedVarName'];
                $value = $data[$extractedVarName] ?? '';

                // Apply type-specific formatting
                $formattedValue = $this->formatVariableValue($value, $assignment['assignedVarType']);

                // Replace using the extracted variable name pattern
                $content = str_replace('{{'.$extractedVarName.'}}', $formattedValue, $content);
            }
        } else {
            $variables = $generatedDocument->template->variables->pluck('varKey')->map(fn($key) => \Illuminate\Support\Str::slug($key, '_'))->toArray();

            $rules = [];
            foreach ($generatedDocument->template->variables as $variable) {
                $slug = \Illuminate\Support\Str::slug($variable->varKey, '_');
                switch ($variable->variableType) {
                    case 'date':
                        $rules[$slug] = 'required|date';
                        break;
                    case 'number':
                        $rules[$slug] = 'required|numeric';
                        break;
                    case 'email':
                        $rules[$slug] = 'required|email';
                        break;
                    case 'phone':
                        $rules[$slug] = ['required', 'regex:/^\+?[0-9\s\-]{7,15}$/'];
                        break;
                    case 'text':
                    default:
                        $rules[$slug] = 'required|string';
                        break;
                }
            }

            $data = $request->validate($rules);

            $content = $generatedDocument->template->content;
            foreach ($generatedDocument->template->variables as $variable) {
                $slug = \Illuminate\Support\Str::slug($variable->varKey, '_');
                $value = $data[$slug] ?? '';
                $content = str_replace('{{'.$variable->varKey.'}}', $value, $content);
            }
        }

        $generatedDocument->update([
            'variables' => $data,
            'content' => $content,
            'updatedBy' => auth()->id(),
        ]);

        return response()->json($generatedDocument);
    }

    public function apiDestroy(GeneratedDocument $generatedDocument)
    {

        if ($generatedDocument->user_id !== auth()->id()) {
            Log::warning('Unauthorized delete attempt');
            return response()->json(['error' => 'Unauthorized to delete this document'], 403);
        }

        try {
            $generatedDocument->update(['deletedBy' => auth()->id()]);
            Log::info('Updated deletedBy field');

            $deleted = $generatedDocument->delete();
            Log::info('Delete result: ' . ($deleted ? 'true' : 'false'));

            if ($deleted) {
                Log::info('Document deleted successfully');
                return response()->json(['message' => 'Generated document deleted successfully.']);
            } else {
                Log::error('Delete returned false');
                return response()->json(['error' => 'Failed to delete document'], 500);
            }
        } catch (\Exception $e) {
            Log::error('Exception during delete: ' . $e->getMessage());
            return response()->json(['error' => 'An error occurred while deleting the document'], 500);
        }
    }

    public function destroy(GeneratedDocument $generatedDocument)
    {

        if ($generatedDocument->user_id !== auth()->id()) {
            Log::warning('Unauthorized web delete attempt');
            return redirect()->back()->with('error', 'Unauthorized to delete this document');
        }

        try {
            $generatedDocument->update(['deletedBy' => auth()->id()]);
            Log::info('Updated deletedBy field for web delete');

            $deleted = $generatedDocument->delete();
            Log::info('Web delete result: ' . ($deleted ? 'true' : 'false'));

            if ($deleted) {
                Log::info('Web document deleted successfully');
                return redirect()->back()->with('success', 'Generated document deleted successfully.');
            } else {
                Log::error('Web delete returned false');
                return redirect()->back()->with('error', 'Failed to delete document');
            }
        } catch (\Exception $e) {
            Log::error('Exception during web delete: ' . $e->getMessage());
            return redirect()->back()->with('error', 'An error occurred while deleting the document');
        }
    }

    public function download($id)
    {
        $doc = GeneratedDocument::with('template', 'user')->findOrFail($id);

        $html = '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body { margin: 0; }</style></head><body>' . $doc->content . '</body></html>';

        $pdf = Pdf::loadHTML($html);
        $pdf->setPaper('a4', 'portrait');
        $pdf->setOptions(['isHtml5ParserEnabled' => true, 'isRemoteEnabled' => false]);

        return $pdf->download("generated_document_{$doc->genId}.pdf");
    }

    /**
     * Format variable value based on type
     */
    protected function formatVariableValue($value, string $type)
    {
        switch ($type) {
            case 'date':
                // Try to format date if it's a valid date string
                try {
                    $date = new \DateTime($value);
                    return $date->format('Y-m-d');
                } catch (\Exception $e) {
                    return $value;
                }

            case 'number':
                return is_numeric($value) ? (float)$value : $value;

            case 'email':
                return filter_var($value, FILTER_VALIDATE_EMAIL) ? strtolower(trim($value)) : $value;

            case 'phone':
                $cleaned = preg_replace('/[^0-9]/', '', $value);
                if (strlen($cleaned) >= 10) {
                    return preg_replace('/(\d{3})(\d{3})(\d{4})/', '($1) $2-$3', $cleaned);
                }
                return $value;

            case 'text':
            default:
                return $value;
        }
    }
}
