@extends('layouts.app')

@section('content')
    <div class="container">
        <h1>Generate: {{ $document->docName }}</h1>
        <form method="POST" action="{{ route('generated_documents.store', $document->docId) }}">
            @csrf

            @foreach($variables as $variable)
                <label>{{ $variable->varKey }}</label><br>
                <input
                    type="text"
                    name="{{ \Illuminate\Support\Str::slug($variable->varKey, '_') }}"
                    required
                    value="{{ old(\Illuminate\Support\Str::slug($variable->varKey, '_')) }}"
                ><br><br>
            @endforeach

            <button type="submit" class="btn btn-primary">Generate Document</button>
        </form>
    </div>
@endsection
