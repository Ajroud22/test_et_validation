@extends('layouts.app')

@section('content')
    <div class="container">
        <h1>My Company Documents</h1>

        @if ($documents->count())
            <table class="table">
                <thead>
                <tr>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Language</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                @foreach ($documents as $doc)
                    <tr>
                        <td>{{ $doc->docName }}</td>
                        <td>{{ $doc->type->typeName ?? 'N/A' }}</td>
                        <td>{{ $doc->langue->langName ?? 'N/A' }}</td>
                        <td>
                            <a href="{{ route('company.documents', $doc->docId) }}" class="btn btn-sm btn-primary">View</a>
                        </td>
                    </tr>
                @endforeach
                </tbody>
            </table>
        @else
            <p>No documents found for your company.</p>
        @endif
    </div>
@endsection
