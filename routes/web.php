<?php

use App\Http\Controllers\ModelsControllers\CompanyController;
use App\Http\Controllers\ModelsControllers\DocumentController;
use App\Http\Controllers\ModelsControllers\GeneratedDocumentController;
use App\Http\Controllers\ModelsControllers\LanguageController;
use App\Http\Controllers\ModelsControllers\TypeController;
use App\Http\Controllers\ModelsControllers\UserController;
use App\Http\Controllers\ModelsControllers\VariableController;
use App\Models\Company;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('home');
});

// Auth
Route::get('/login', fn() => view('auth.login'))->name('login');

Route::get('/register', function () {
    $companies = Company::all();
    return view('auth.register', compact('companies'));
})->name('register');

// Resource Controllers (Protected)
Route::middleware('auth')->group(function () {
    Route::resource('companies', CompanyController::class);
    Route::resource('documents', DocumentController::class);
    Route::resource('languages', LanguageController::class);
    Route::resource('types', TypeController::class);
    Route::resource('variables', VariableController::class);
    
    // Word document upload
    Route::post('/documents/upload-word', [DocumentController::class, 'uploadWordDocument'])->name('documents.upload-word');
});

// Special Routes (Protected)
Route::middleware('auth')->group(function () {
    Route::get('/documents/{document}/preview', [DocumentController::class, 'preview'])->name('documents.preview');
    Route::get('/documents/{document}/generate', [DocumentController::class, 'showGenerateForm'])->name('documents.generate.form');
    Route::post('/documents/{document}/generate', [DocumentController::class, 'generateDocument'])->name('documents.generate');

    Route::get('/generated_documents/{generatedDocument}', [GeneratedDocumentController::class, 'show'])->name('generated_documents.show');
    Route::get('/generated_documents/{generatedDocument}/download', [GeneratedDocumentController::class, 'download'])->name('generated_documents.download');
    Route::get('/generated_documents/{generatedDocument}/edit', [GeneratedDocumentController::class, 'edit'])->name('generated_documents.edit');
    Route::put('/generated_documents/{generatedDocument}', [GeneratedDocumentController::class, 'update'])->name('generated_documents.update');
    Route::delete('/generated_documents/{generatedDocument}', [GeneratedDocumentController::class, 'destroy'])->name('generated_documents.destroy');
    Route::get('/generated_documents', [GeneratedDocumentController::class, 'index'])->name('generated_documents.index');
});



Route::get('/my-company-documents', [CompanyController::class, 'myCompanyDocuments'])
    ->middleware('auth')
    ->name('company.documents');

Route::prefix('users')->group(function () {
    Route::get('/', [UserController::class, 'index']);      // ✅ Get all users
    Route::post('/', [UserController::class, 'store']);     // ✅ Create user
    Route::get('/{user}', [UserController::class, 'show']); // ✅ Get single user
    Route::put('/{user}', [UserController::class, 'update']); // ✅ Full update
    Route::patch('/{user}', [UserController::class, 'updatePartial']); // ✅ Partial update (like toggle canCreate)
    Route::delete('/{user}', [UserController::class, 'destroy']); // ✅ Delete user
});

require __DIR__.'/auth.php';
