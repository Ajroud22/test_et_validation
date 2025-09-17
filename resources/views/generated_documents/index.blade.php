<!DOCTYPE html>
<html>
<head>
    <title>Generated Documents</title>
    <style>
        table {
            border-collapse: collapse; width: 100%;
        }
        th, td {
            padding: 8px; border: 1px solid #ddd; text-align: left;
        }
        a.button {
            padding: 6px 12px;
            background-color: #007BFF;
            color: white;
            text-decoration: none;
            border-radius: 4px;
        }
        a.button:hover {
            background-color: #0056b3;
        }
    </style>
</head>
<body>
<h1>All Generated Documents</h1>

<table>
    <thead>
    <tr>
        <th>ID</th>
        <th>Template Name</th>
        <th>Created By (User ID)</th>
        <th>Created At</th>
        <th>Actions</th>
    </tr>
    </thead>
    <tbody>
    @forelse($generatedDocuments as $doc)
        <tr>
            <td>{{ $doc->genId }}</td>
            <td>{{ $doc->template->docName ?? 'Template Missing' }}</td>
            <td>{{ $doc->user->username ?? 'Unknown User' }}</td>
            <td>{{ $doc->created_at->format('Y-m-d H:i') }}</td>
            <td>
                <a class="button" href="{{ route('generated_documents.show', $doc->genId) }}">View</a>
                <a class="button" href="{{ route('generated_documents.download', $doc->genId) }}" target="_blank">Download PDF</a>
            </td>
        </tr>
    @empty
        <tr><td colspan="5">No generated documents found.</td></tr>
    @endforelse
    </tbody>
</table>

{{ $generatedDocuments->links() }}

</body>
</html>
