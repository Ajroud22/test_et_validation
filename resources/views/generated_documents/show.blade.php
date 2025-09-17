<!DOCTYPE html>
<html>
<head>
    <title>{{ $generatedDocument->template->docName ?? 'Template Missing' }}</title>
</head>
<body>
<h1>{{ $generatedDocument->template->docName ?? 'Template Missing' }}</h1>

<div>{!! $generatedDocument->content !!}</div>

<a href="{{ route('generated_documents.download', $generatedDocument->genId) }}">Download PDF</a>
<a href="{{ route('generated_documents.edit', $generatedDocument->genId) }}">Edit</a>

<form method="POST" action="{{ route('generated_documents.destroy', $generatedDocument->genId) }}" style="display:inline;">
    @csrf
    @method('DELETE')
    <button type="submit">Delete</button>
</form>
</body>
</html>
