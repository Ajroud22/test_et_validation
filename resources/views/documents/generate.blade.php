@extends('layouts.app')

<!DOCTYPE html>
<html>
<head>
    <title>Generate Document - {{ $document->docName }}</title>
</head>
<body>
<h1>Generate Document: {{ $document->docName }}</h1>

@if ($errors->any())
    <div style="color:red;">
        <ul>
            @foreach ($errors->all() as $error)
                <li>{{ $error }}</li>
            @endforeach
        </ul>
    </div>
@endif

@if(session('success'))
    <div style="color:green;">
        {{ session('success') }}
    </div>
@endif

<div style="margin-bottom: 20px;">
    <h3>Document Information</h3>
    <p><strong>Name:</strong> {{ $document->docName }}</p>
    <p><strong>Type:</strong> {{ $document->type->typeName ?? 'N/A' }}</p>
    <p><strong>Language:</strong> {{ $document->langue->langName ?? 'N/A' }}</p>
    <p><strong>Company:</strong> {{ $document->company->companyName ?? 'N/A' }}</p>
    
    @if($document->file_path)
        <p><strong>Original File:</strong> {{ $document->original_filename }}</p>
        <p><strong>File Size:</strong> {{ number_format($document->file_size / 1024, 2) }} KB</p>
    @endif
</div>

@if($document->extracted_variables && count($document->extracted_variables) > 0)
    <div>
        <h3>Fill in Variable Values</h3>
        <form method="POST" action="{{ route('documents.generate', $document->docId) }}">
            @csrf
            
            @foreach($document->extracted_variables as $variable)
                <div style="margin-bottom: 15px;">
                    <label for="var_{{ $variable }}"><strong>{{ $variable }}:</strong></label><br>
                    <input type="text" 
                           id="var_{{ $variable }}" 
                           name="variables[{{ $variable }}]" 
                           value="{{ old('variables.' . $variable) }}" 
                           style="width: 300px; padding: 5px;"
                           placeholder="Enter value for {{ $variable }}">
                </div>
            @endforeach
            
            <br>
            <button type="submit" style="padding: 10px 20px; background-color: #007cba; color: white; border: none; cursor: pointer;">
                Generate Document
            </button>
        </form>
    </div>
@else
    <div style="color: orange;">
        <p>No variables found in this document. The document will be generated as-is.</p>
        <form method="POST" action="{{ route('documents.generate', $document->docId) }}">
            @csrf
            <input type="hidden" name="variables" value="{}">
            <button type="submit" style="padding: 10px 20px; background-color: #007cba; color: white; border: none; cursor: pointer;">
                Download Document
            </button>
        </form>
    </div>
@endif

<br><br>
<a href="{{ route('documents.index') }}">Back to documents list</a>

</body>
</html>