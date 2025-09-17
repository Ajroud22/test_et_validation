@extends('layouts.app')

    <!DOCTYPE html>
<html>
<head>
    <title>Documents List</title>
</head>
<body>

<h1>Documents Index</h1>

<a href="{{ route('documents.create') }}" style="margin-bottom: 20px; display: inline-block; padding: 10px; background-color: #007cba; color: white; text-decoration: none;">Create New Document</a>

<table border="1" cellpadding="8" cellspacing="0">
    <thead>
    <tr>
        <th>Name</th>
        <th>Type</th>
        <th>Language</th>
        <th>Company</th>
        <th>Content/File</th>
        <th>Variables</th>
        <th>Activated</th>
        <th>Validated</th>
        <th>Actions</th>
    </tr>
    </thead>
    <tbody>
    @forelse ($documents as $document)
        <tr>
            <td>{{ $document->docName }}</td>
            <td>{{ $document->type->typeName ?? 'N/A' }}</td>
            <td>{{ $document->langue->langName ?? 'N/A' }}</td>
            <td>{{ $document->company->companyName ?? 'N/A' }}</td>
            <td>
                @if($document->file_path)
                    <strong>File:</strong> {{ $document->original_filename }}<br>
                    <small>{{ number_format($document->file_size / 1024, 2) }} KB</small>
                @else
                    {!! Str::limit(strip_tags($document->content), 100) !!}
                @endif
            </td>
            <td>
                @if($document->extracted_variables && count($document->extracted_variables) > 0)
                    {{ implode(', ', $document->extracted_variables) }}
                @elseif ($document->variables->count())
                    {{ $document->variables->pluck('varKey')->join(', ') }}
                @else
                    None
                @endif
            </td>
            <td>{{ $document->isActivated ? 'Yes' : 'No' }}</td>
            <td>{{ $document->isValidated ? 'Yes' : 'No' }}</td>
            <td>
                @if($document->file_path)
                    <a href="{{ route('documents.generate.form', $document->docId) }}">Generate Document</a><br>
                @else
                    <a href="{{ route('documents.preview', $document->docId) }}" target="_blank">Preview PDF</a><br>
                @endif
                <a href="{{ route('documents.show', $document->docId) }}">View</a><br>
                <a href="{{ route('documents.edit', $document->docId) }}">Edit</a>
            </td>
        </tr>
    @empty
        <tr>
            <td colspan="9">No documents found.</td>
        </tr>
    @endforelse
    </tbody>
</table>

</body>
</html>
