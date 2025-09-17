<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\ModelsControllers\CompanyController;
use App\Http\Controllers\ModelsControllers\DocumentController;
use App\Http\Controllers\ModelsControllers\GeneratedDocumentController;
use App\Http\Controllers\ModelsControllers\LanguageController;
use App\Http\Controllers\ModelsControllers\TypeController;
use App\Http\Controllers\ModelsControllers\UserController;
use App\Http\Controllers\ModelsControllers\VariableController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Public routes (no authentication required)
Route::post('/register', [RegisteredUserController::class, 'store']);
Route::post('/login', [AuthenticatedSessionController::class, 'store']);

// Protected routes (require authentication)
Route::middleware(['auth:sanctum'])->group(function () {

    // Authentication routes
    Route::post('/logout', [AuthenticatedSessionController::class, 'destroy']);
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Document routes
    Route::get('/documents', [DocumentController::class, 'index']);
    Route::post('/documents', [DocumentController::class, 'store']);
    Route::post('/documents/{document}/refresh-assignments', [DocumentController::class, 'refreshVariableAssignments']); // Refresh assignments route
    Route::get('/documents/{document}', [DocumentController::class, 'show']);
    Route::put('/documents/{document}', [DocumentController::class, 'update']);
    Route::delete('/documents/{document}', [DocumentController::class, 'destroy']);
    Route::patch('/documents/{document}/partial', [DocumentController::class, 'updatePartial']);
    Route::get('/documents/{document}/preview', [DocumentController::class, 'preview']);

    // Word document routes
    Route::post('/documents/upload-word', [DocumentController::class, 'uploadWordDocument']);
    Route::post('/documents/{document}/generate', [DocumentController::class, 'generateDocument']);
    Route::get('/documents/{document}/analyze', [DocumentController::class, 'analyzeDocument']);
    Route::get('/documents/download-generated/{filename}', [DocumentController::class, 'downloadGenerated'])->name('documents.download-generated');


    // Type routes
    Route::get('/types', [TypeController::class, 'typeIndex']);
    Route::post('/types', [TypeController::class, 'typeStore']);
    Route::get('/types/{type}', [TypeController::class, 'typeShow']);
    Route::put('/types/{type}', [TypeController::class, 'typeUpdate']);
    Route::delete('/types/{type}', [TypeController::class, 'typeDestroy']);

    // Language routes
    Route::get('/languages', [LanguageController::class, 'languageIndex']);
    Route::post('/languages', [LanguageController::class, 'languageStore']);
    Route::get('/languages/{language}', [LanguageController::class, 'languageShow']);
    Route::put('/languages/{language}', [LanguageController::class, 'languageUpdate']);
    Route::delete('/languages/{language}', [LanguageController::class, 'languageDestroy']);

    // Company routes
    Route::post('/companies', [CompanyController::class, 'store']);
    Route::get('/companies/{company}', [CompanyController::class, 'show']);
    Route::put('/companies/{company}', [CompanyController::class, 'update']);
    Route::delete('/companies/{company}', [CompanyController::class, 'destroy']);

    // Variable routes
    Route::apiResource('variables', VariableController::class);
    Route::get('/variables', [VariableController::class, 'index']);
    Route::post('/variables', [VariableController::class, 'store']);
    Route::get('/variables/{variable}', [VariableController::class, 'show']);
    Route::put('/variables/{variable}', [VariableController::class, 'update']);
    Route::delete('/variables/{variable}', [VariableController::class, 'destroy']);

    // Generated document routes
    Route::get('/generated-documents', [GeneratedDocumentController::class, 'apiIndex']);
    Route::post('/generated-documents', [GeneratedDocumentController::class, 'apiStore']);
    Route::get('/generated-documents/{generatedDocument}', [GeneratedDocumentController::class, 'apiShow']);
    Route::put('/generated-documents/{generatedDocument}', [GeneratedDocumentController::class, 'apiUpdate']);
    Route::delete('/generated-documents/{generatedDocument}', [GeneratedDocumentController::class, 'apiDestroy']);
    Route::get('/generated-documents/{id}/download', [GeneratedDocumentController::class, 'download']);

    Route::get('/my-company-documents', [CompanyController::class, 'myCompanyDocuments']);
    Route::delete('/company-documents/{docId}', [CompanyController::class, 'destroyDocument']);
    Route::get('/my-company-generated-documents', [CompanyController::class, 'myCompanyGeneratedDocuments']);
    Route::delete('company/generated-documents/{id}', [CompanyController::class, 'destroyGeneratedDocument']);
    // User routes
    Route::get('/users', [UserController::class, 'index']);
    Route::post('/users', [UserController::class, 'store']);
    Route::get('/users/{user}', [UserController::class, 'show']);
    Route::put('/users/{user}', [UserController::class, 'update']);
    Route::patch('/users/{user}', [UserController::class, 'updatePartial']);
    Route::delete('/users/{user}', [UserController::class, 'destroy']);

});
Route::get('/companies', [CompanyController::class, 'index']);
