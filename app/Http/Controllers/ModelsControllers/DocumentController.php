<?php

namespace App\Http\Controllers\ModelsControllers;

use App\Models\Document;
use App\Models\Variable;
use App\Services\WordDocumentService;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;

class DocumentController extends Controller
{
    protected $wordDocumentService;

    public function __construct(WordDocumentService $wordDocumentService)
    {
        $this->wordDocumentService = $wordDocumentService;
    }

    public function index()
    {
        $documents = Document::with(['type', 'langue', 'company', 'variables'])->get();

        $transformedDocuments = $documents->map(function ($document) {
            $document = $this->ensureVariableAssignments($document);

            $documentArray = $document->toArray();
            $documentArray['fileName'] = $document->original_filename ?? null;

            return $documentArray;
        });

        return response()->json($transformedDocuments);
    }

    public function show(Document $document)
    {
        \Log::info('DocumentController::show called', [
            'document_id' => $document->docId,
            'route_name' => request()->route()->getName(),
            'url' => request()->url(),
            'method' => request()->method()
        ]);

        $document->load(['user', 'company', 'type', 'langue', 'variables']);

        $document = $this->ensureVariableAssignments($document);

        $response = [
            'docId' => $document->docId,
            'docName' => $document->docName,
            'content' => $document->content,
            'fileName' => $document->original_filename,
            'extractedVariables' => $document->extracted_variables,
            'variableAssignments' => $document->variable_assignments,
            'typeId' => $document->typeId,
            'langId' => $document->langId,
            'companyId' => $document->companyId,
            'userId' => $document->userId,
            'isValidated' => $document->isValidated,
            'isActivated' => $document->isActivated,
            'uploadDate' => $document->uploadDate,
            'file_path' => $document->file_path,
            'original_filename' => $document->original_filename,
            'file_size' => $document->file_size,
            'mime_type' => $document->mime_type,
            'createdBy' => $document->createdBy,
            'updatedBy' => $document->updatedBy,
            'deletedBy' => $document->deletedBy,
            'created_at' => $document->created_at,
            'updated_at' => $document->updated_at,
            // Include relationships
            'user' => $document->user,
            'company' => $document->company,
            'type' => $document->type,
            'langue' => $document->langue,
            'variables' => $document->variables,
        ];

        \Log::info('DocumentController::show response', [
            'response_keys' => array_keys($response),
            'extractedVariables' => $response['extractedVariables'],
            'variableAssignments' => $response['variableAssignments'],
            'variableAssignments_count' => count($response['variableAssignments']),
            'extractedVariables_count' => count($response['extractedVariables'])
        ]);

        return response()->json($response);
    }

    /**
     * Upload Word document and extract variables
     */
    public function uploadWordDocument(Request $request)
    {
        $this->authorizeAction();

        $request->validate([
            'docName' => 'required|string|max:255',
            'companyId' => 'required|exists:companies,companyId',
            'typeId' => 'required|exists:types,typeId',
            'langId' => 'required|exists:languages,langId',
            'word_file' => 'required|file|mimes:doc,docx|max:10240', // 10MB max
            'variable_assignments' => 'nullable|array',
            'variable_assignments.*.extractedVarName' => 'required|string',
            'variable_assignments.*.assignedVarId' => 'required|integer|exists:variables,varId',
            'variable_assignments.*.assignedVarType' => 'required|string|in:text,date,number,email,phone',
        ]);

        try {
            if ($request->has('variable_assignments') && !empty($request->variable_assignments)) {
                $this->validateVariableAssignments($request->variable_assignments);
            }

            $fileInfo = $this->wordDocumentService->storeWordFile($request->file('word_file'));

            $fullFilePath = $this->wordDocumentService->getFullFilePath($fileInfo['file_path']);
            $extractedVariables = $this->wordDocumentService->extractVariables($fullFilePath);

            $documentData = [
                'docName' => $request->docName,
                'userId' => auth()->id(),
                'companyId' => $request->companyId,
                'typeId' => $request->typeId,
                'langId' => $request->langId,
                'uploadDate' => now(),
                'createdBy' => auth()->id(),
                'file_path' => $fileInfo['file_path'],
                'original_filename' => $fileInfo['original_filename'],
                'file_size' => $fileInfo['file_size'],
                'mime_type' => $fileInfo['mime_type'],
                'extracted_variables' => $extractedVariables,
                'variable_assignments' => $request->variable_assignments,
                'isValidated' => false,
                'isActivated' => false,
            ];

            $document = Document::create($documentData);

            return response()->json([
                'message' => 'Word document uploaded successfully.',
                'document' => $document->load(['type', 'langue', 'company']),
                'extracted_variables' => $extractedVariables,
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error uploading document: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Generate document with variable values
     */
    public function generateDocument(Request $request, Document $document)
    {
        $this->authorizeAction();

        $request->validate([
            'variables' => 'required|array',
            'output_format' => 'sometimes|string|in:word,pdf,both',
            'pdf_options' => 'sometimes|array',
        ]);

        try {
            if (!$document->file_path) {
                return response()->json([
                    'message' => 'No Word file associated with this document.'
                ], 400);
            }

            $fullFilePath = $this->wordDocumentService->getFullFilePath($document->file_path);

            // Use variable assignments if available, otherwise fall back to old system
            $variablesToReplace = [];

            if (!empty($document->variable_assignments)) {
                // New system: use variable assignments
                foreach ($document->variable_assignments as $assignment) {
                    $extractedVarName = $assignment['extractedVarName'];

                    // Check if the form data contains a value for this extracted variable
                    if (isset($request->variables[$extractedVarName])) {
                        $value = $request->variables[$extractedVarName];

                        // Apply type-specific formatting
                        $formattedValue = $this->formatVariableValue($value, $assignment['assignedVarType']);
                        $variablesToReplace[$extractedVarName] = $formattedValue;
                    }
                }
            } else {
                // Old system: use variables directly
                $variablesToReplace = $request->variables;
            }

            $outputFormat = $request->input('output_format', 'word');
            $pdfOptions = $request->input('pdf_options', []);

            // Process complex template with advanced features
            $processingOptions = [
                'generate_pdf' => in_array($outputFormat, ['pdf', 'both']),
                'paper_size' => $pdfOptions['paper_size'] ?? 'A4',
                'orientation' => $pdfOptions['orientation'] ?? 'portrait',
            ];

            // Handle images if provided
            if (!empty($request->variables['images'])) {
                $variablesToReplace['images'] = $request->variables['images'];
            }

            $result = $this->wordDocumentService->processComplexTemplate(
                $fullFilePath,
                $variablesToReplace,
                $processingOptions
            );

            // Return appropriate file based on requested format
            switch ($outputFormat) {
                case 'pdf':
                    if ($result['pdf_path']) {
                        return response()->download($result['pdf_path'], $document->docName . '_generated.pdf')
                            ->deleteFileAfterSend(true);
                    }
                    break;

                case 'both':
                    // For 'both', return JSON with download links
                    return response()->json([
                        'message' => 'Documents generated successfully',
                        'word_download_url' => route('documents.download-generated', ['path' => basename($result['word_path'])]),
                        'pdf_download_url' => $result['pdf_path'] ? route('documents.download-generated', ['path' => basename($result['pdf_path'])]) : null,
                        'processing_time' => $result['processing_time'] ?? 0,
                    ]);

                case 'word':
                default:
                    return response()->download($result['word_path'], $document->docName . '_generated.docx')
                        ->deleteFileAfterSend(true);
            }

        } catch (\Exception $e) {
            \Log::error('Error generating document', [
                'document_id' => $document->docId,
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'message' => 'Error generating document: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Analyze uploaded Word document
     */
    public function analyzeDocument(Request $request, Document $document)
    {
        $this->authorizeAction();

        try {
            if (!$document->file_path) {
                return response()->json([
                    'message' => 'No Word file associated with this document.'
                ], 400);
            }

            $fullFilePath = $this->wordDocumentService->getFullFilePath($document->file_path);
            $analysis = $this->wordDocumentService->analyzeDocument($fullFilePath);

            return response()->json([
                'message' => 'Document analysis completed',
                'analysis' => $analysis,
                'document' => [
                    'docId' => $document->docId,
                    'docName' => $document->docName,
                    'file_path' => $document->file_path,
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error analyzing document: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Download generated file
     */
    public function downloadGenerated(Request $request, string $filename)
    {
        $this->authorizeAction();

        $tempPath = storage_path('app/temp/' . $filename);

        if (!file_exists($tempPath)) {
            return response()->json(['message' => 'File not found'], 404);
        }

        return response()->download($tempPath)->deleteFileAfterSend(true);
    }

    /**
     * Show form for generating document with variables
     */
    public function showGenerateForm(Document $document)
    {
        $document->load(['type', 'langue', 'company']);
        return view('documents.generate', compact('document'));
    }

    public function store(Request $request)
    {
        $this->authorizeAction();

        $data = $request->validate([
            'docName' => 'required|string|max:255',
            'isValidated' => 'sometimes|boolean',
            'isActivated' => 'sometimes|boolean',
            'companyId' => 'required|exists:companies,companyId',
            'typeId' => 'required|exists:types,typeId',
            'langId' => 'required|exists:languages,langId',
            'variables' => 'nullable|array',
            'variables.*' => 'exists:variables,varId',
            'content' => 'nullable|string',
            'fileName' => 'nullable|string',
            'extractedVariables' => 'nullable|array',
            'extractedVariables.*' => 'string',
            'variable_assignments' => 'nullable|array',
            'variable_assignments.*.extractedVarName' => 'required|string',
            'variable_assignments.*.assignedVarId' => 'required|integer|exists:variables,varId',
            'variable_assignments.*.assignedVarType' => 'required|string|in:text,date,number,email,phone',
        ]);

        // Validate variable assignments
        if (!empty($data['variable_assignments'])) {
            $this->validateVariableAssignments($data['variable_assignments']);
        }

        $data['userId'] = auth()->id();  // set userId from authenticated user
        $data['uploadDate'] = now();
        $data['createdBy'] = auth()->id();

        // Map extractedVariables to extracted_variables for database storage
        if (isset($data['extractedVariables'])) {
            $data['extracted_variables'] = $data['extractedVariables'];
            unset($data['extractedVariables']);
        }

        // Store fileName as original_filename for database storage
        if (isset($data['fileName'])) {
            $data['original_filename'] = $data['fileName'];
            unset($data['fileName']);
        }

        $document = Document::create($data);

        if (!empty($data['variables'])) {
            $document->variables()->sync($data['variables']);
        }

        return response()->json([
            'message' => 'Document created successfully.',
            'document' => $document->load(['type', 'langue', 'company', 'variables']),
        ], 201);
    }

    public function update(Request $request, Document $document)
    {
        $this->authorizeAction();

        $data = $request->validate([
            'docName' => 'required|string|max:255',
            'uploadDate' => 'required|date',
            'isValidated' => 'sometimes|boolean',
            'isActivated' => 'sometimes|boolean',
            'companyId' => 'required|exists:companies,companyId', // fixed here
            'typeId' => 'required|exists:types,typeId',           // fixed here
            'langId' => 'required|exists:languages,langId',       // fixed here
            'variables' => 'nullable|array',
            'variables.*' => 'exists:variables,varId',
            'content' => 'nullable|string',
            'fileName' => 'nullable|string',
            'extractedVariables' => 'nullable|array',
            'extractedVariables.*' => 'string',
            'variable_assignments' => 'nullable|array',
            'variable_assignments.*.extractedVarName' => 'required|string',
            'variable_assignments.*.assignedVarId' => 'required|integer|exists:variables,varId',
            'variable_assignments.*.assignedVarType' => 'required|string|in:text,date,number,email,phone',
        ]);

        // Validate variable assignments
        if (!empty($data['variable_assignments'])) {
            $this->validateVariableAssignments($data['variable_assignments']);
        }

        // ✅ Set updatedBy automatically
        $data['updatedBy'] = auth()->id();

        // Map extractedVariables to extracted_variables for database storage
        if (isset($data['extractedVariables'])) {
            $data['extracted_variables'] = $data['extractedVariables'];
            unset($data['extractedVariables']);
        }

        // Store fileName as original_filename for database storage
        if (isset($data['fileName'])) {
            $data['original_filename'] = $data['fileName'];
            unset($data['fileName']);
        }

        $document->update($data);

        if (!empty($data['variables'])) {
            $document->variables()->sync($data['variables']);
        } else {
            $document->variables()->detach();
        }

        return response()->json([
            'message' => 'Document updated successfully.',
            'document' => $document->load(['type', 'langue', 'company', 'variables']),
        ]);
    }
    public function updatePartial(Request $request, Document $document)
    {
        $this->authorizeAction();

        $validated = $request->validate([
            'isValidated' => 'sometimes|boolean',
            'isActivated' => 'sometimes|boolean',
        ]);

        $validated['updatedBy'] = auth()->id();

        $document->update($validated);

        return response()->json([
            'message' => 'Document partially updated successfully.',
            'document' => $document,
        ]);
    }
    public function destroy(Document $document)
    {
        $this->authorizeAction();

        // ✅ Mark deletedBy *before* deleting
        $document->deletedBy = auth()->id();
        $document->save();

        $document->variables()->detach();
        $document->delete();

        return response()->json(['message' => 'Document deleted successfully.']);
    }

    public function preview(Document $document)
    {
        $pdf = Pdf::loadView('documents.preview', compact('document'));
        return $pdf->stream('document_preview.pdf');
    }



    /**
     * Force refresh variable assignments for a document
     */
    public function refreshVariableAssignments(Document $document)
    {
        // Clear existing assignments to force regeneration
        $document->update([
            'extracted_variables' => [],
            'variable_assignments' => []
        ]);

        // Reload the document
        $document->refresh();

        // Force regeneration
        $document = $this->ensureVariableAssignments($document);

        return response()->json([
            'message' => 'Variable assignments refreshed',
            'document_id' => $document->docId,
            'extractedVariables' => $document->extracted_variables,
            'variableAssignments' => $document->variable_assignments
        ]);
    }

    protected function authorizeAction()
    {
        $user = auth()->user();

        if (!$user || (!$user->is_admin && !$user->canCreate)) {
            abort(403, 'Unauthorized.');
        }
    }

    /**
     * Validate variable assignments
     */
    protected function validateVariableAssignments($variableAssignments)
    {
        if (empty($variableAssignments)) {
            return;
        }

        foreach ($variableAssignments as $index => $assignment) {
            // Check if variable exists and get its type
            $variable = Variable::find($assignment['assignedVarId']);

            if (!$variable) {
                throw new \Illuminate\Validation\ValidationException(
                    validator([], [])->errors()->add("variable_assignments.{$index}.assignedVarId",
                        "Variable with ID {$assignment['assignedVarId']} does not exist.")
                );
            }

            // Validate that assignedVarType matches the actual variable type
            if ($assignment['assignedVarType'] !== $variable->variableType) {
                throw new \Illuminate\Validation\ValidationException(
                    validator([], [])->errors()->add("variable_assignments.{$index}.assignedVarType",
                        "Assigned variable type '{$assignment['assignedVarType']}' does not match actual variable type '{$variable->variableType}'.")
                );
            }

            // Validate that extractedVarName is not empty
            if (empty(trim($assignment['extractedVarName']))) {
                throw new \Illuminate\Validation\ValidationException(
                    validator([], [])->errors()->add("variable_assignments.{$index}.extractedVarName",
                        "Extracted variable name cannot be empty.")
                );
            }
        }
    }

    /**
     * Ensure document has proper variable assignments
     */
    protected function ensureVariableAssignments(Document $document)
    {
        // Ensure extracted_variables is always an array (not null)
        if (is_null($document->extracted_variables)) {
            $document->extracted_variables = [];
        }

        // If extracted_variables is empty but content has variables, extract them
        if (empty($document->extracted_variables) && !empty($document->content)) {
            preg_match_all('/\{\{([^}]+)\}\}/', $document->content, $matches);
            if (!empty($matches[1])) {
                $extractedVars = array_unique($matches[1]);
                $document->update(['extracted_variables' => $extractedVars]);
                $document->extracted_variables = $extractedVars;
            }
        }

        // Ensure variable_assignments is always an array (not null)
        if (is_null($document->variable_assignments)) {
            $document->variable_assignments = [];
        }

        // If we have extracted variables but no assignments, create intelligent defaults
        if (!empty($document->extracted_variables) && empty($document->variable_assignments)) {
            $this->createDefaultVariableAssignments($document);
        }

        return $document;
    }

    /**
     * Create intelligent default variable assignments
     */
    protected function createDefaultVariableAssignments(Document $document)
    {
        $defaultAssignments = [];

        // Load all available variables (variables are global, not company-specific)
        $availableVariables = \App\Models\Variable::all();

        if ($availableVariables->isEmpty()) {
            // If no variables exist in the system, log this issue and skip assignment creation
            \Log::warning('No variables found in system for document', [
                'document_id' => $document->docId,
                'extracted_variables' => $document->extracted_variables
            ]);

            // Don't create assignments with invalid IDs - this would cause errors
            // Instead, leave assignments empty so frontend falls back to text inputs
            return;
        } else {
            foreach ($document->extracted_variables as $extractedVar) {
                $matchingVariable = $this->findBestVariableMatch($extractedVar, $availableVariables);

                if ($matchingVariable) {
                    $defaultAssignments[] = [
                        'extractedVarName' => $extractedVar,
                        'assignedVarId' => $matchingVariable->varId,
                        'assignedVarType' => $matchingVariable->variableType
                    ];
                } else {
                    // Use first available text variable as fallback
                    $fallbackVariable = $availableVariables->where('variableType', 'text')->first()
                                     ?? $availableVariables->first();

                    if ($fallbackVariable) {
                        $defaultAssignments[] = [
                            'extractedVarName' => $extractedVar,
                            'assignedVarId' => $fallbackVariable->varId,
                            'assignedVarType' => $this->guessVariableType($extractedVar)
                        ];
                    }
                }
            }
        }

        if (!empty($defaultAssignments)) {
            $document->update(['variable_assignments' => $defaultAssignments]);
            $document->variable_assignments = $defaultAssignments;

            \Log::info('Created default variable assignments', [
                'document_id' => $document->docId,
                'assignments' => $defaultAssignments
            ]);
        }
    }

    /**
     * Find the best matching variable for an extracted variable name
     */
    protected function findBestVariableMatch($extractedVar, $availableVariables)
    {
        $extractedLower = strtolower($extractedVar);

        // Try exact match first
        $exactMatch = $availableVariables->first(function($variable) use ($extractedLower) {
            return strtolower($variable->varKey) === $extractedLower;
        });

        if ($exactMatch) {
            return $exactMatch;
        }

        // Try partial matches
        $partialMatch = $availableVariables->first(function($variable) use ($extractedLower) {
            $varKeyLower = strtolower($variable->varKey);
            return strpos($varKeyLower, $extractedLower) !== false ||
                   strpos($extractedLower, $varKeyLower) !== false;
        });

        if ($partialMatch) {
            return $partialMatch;
        }

        // Try type-based matching (guess type from name and find matching variable)
        $guessedType = $this->guessVariableType($extractedVar);
        $typeMatch = $availableVariables->where('variableType', $guessedType)->first();

        return $typeMatch;
    }

    /**
     * Guess variable type from variable name
     */
    protected function guessVariableType($variableName)
    {
        $nameLower = strtolower($variableName);

        // Date patterns
        if (preg_match('/date|datum|fecha|data|день/', $nameLower)) {
            return 'date';
        }

        // Number/Price patterns
        if (preg_match('/prix|price|cost|amount|total|sum|number|num|qty|quantity|count/', $nameLower)) {
            return 'number';
        }

        // Email patterns
        if (preg_match('/email|mail|courriel/', $nameLower)) {
            return 'email';
        }

        // Phone patterns
        if (preg_match('/phone|tel|mobile|cell|numero/', $nameLower)) {
            return 'phone';
        }

        // Default to text
        return 'text';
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
                    return $value; // Return original if not a valid date
                }

            case 'number':
                // Ensure it's a number format
                return is_numeric($value) ? (float)$value : $value;

            case 'email':
                // Basic email validation/formatting
                return filter_var($value, FILTER_VALIDATE_EMAIL) ? strtolower(trim($value)) : $value;

            case 'phone':
                // Basic phone formatting (remove non-digits and format)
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
