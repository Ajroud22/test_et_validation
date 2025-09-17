@extends('layouts.app')

    <!DOCTYPE html>
<html>
<head>
    <title>Create Document</title>
</head>
<body>
<h1>Create Document</h1>

@if ($errors->any())
    <div style="color:red;">
        <ul>
            @foreach ($errors->all() as $error)
                <li>{{ $error }}</li>
            @endforeach
        </ul>
    </div>
@endif

<div style="margin-bottom: 20px;">
    <h3>Upload Word Document</h3>
    <form method="POST" action="{{ route('documents.upload-word') }}" enctype="multipart/form-data">
        @csrf

        <label>Document Name:</label><br>
        <input type="text" name="docName" value="{{ old('docName') }}" required><br><br>

        <label>Word File:</label><br>
        <input type="file" name="word_file" accept=".doc,.docx" required><br>
        <small>Upload a Word document (.doc or .docx) with variables in {{variable}} format</small><br><br>

        <label>Type:</label><br>
        <select name="typeId" required>
            <option value="">Select Type</option>
            @foreach($types as $type)
                <option value="{{ $type->typeId }}">{{ $type->typeName }}</option>
            @endforeach
        </select>
        <br><br>

        <label>Language:</label><br>
        <select name="langId" required>
            <option value="">Select Language</option>
            @foreach($languages as $language)
                <option value="{{ $language->langId }}">{{ $language->langName }}</option>
            @endforeach
        </select>
        <br><br>

        <label>Company:</label><br>
        <select name="companyId" required>
            <option value="">Select Company</option>
            @foreach($companies as $company)
                <option value="{{ $company->companyId }}" {{ old('companyId') == $company->companyId ? 'selected' : '' }}>
                    {{ $company->companyName }}
                </option>
            @endforeach
        </select>
        <br><br>

        <button type="submit">Upload Word Document</button>
    </form>
</div>

<hr>

<div>
    <h3>Or Create Text-Based Document</h3>
    <form method="POST" action="{{ route('documents.store') }}">
        @csrf

        <label>Name:</label><br>
        <input type="text" name="docName" value="{{ old('docName') }}" required><br><br>

        <label>Type:</label><br>
        <select name="typeId" required>
            <option value="">Select Type</option>
            @foreach($types as $type)
                <option value="{{ $type->typeId }}">{{ $type->typeName }}</option>
            @endforeach
        </select>
        <br><br>

        <label>Language:</label><br>
        <select name="langId" required>
            <option value="">Select Language</option>
            @foreach($languages as $language)
                <option value="{{ $language->langId }}">{{ $language->langName }}</option>
            @endforeach
        </select>
        <br><br>

        <label>Document Content:</label><br>
        <textarea name="content" rows="10" cols="50" placeholder="Enter document content with variables in {{variable}} format">{{ old('content') }}</textarea>
        <br><br>

        <label>Variables:</label><br>
        <div style="max-height: 150px; overflow-y: scroll; border: 1px solid #ccc; padding: 5px; width: 300px;">
            @foreach($variables as $variable)
                <div>
                    <input
                        type="checkbox"
                        id="var_{{ $variable->varId }}"
                        name="variables[]"
                        value="{{ $variable->varId }}"
                        data-placeholder="{{ '{' }}{{ '{' }}{{ $variable->varKey }}{{ '}' }}{{ '}' }}"
                        @if(is_array(old('variables')) && in_array($variable->varId, old('variables'))) checked @endif
                    >
                    <label for="var_{{ $variable->varId }}">{{ $variable->varKey }}</label>
                </div>
            @endforeach
        </div>
        <br><br>

        <label>Company:</label><br>
        <select name="companyId" required>
            <option value="">Select Company</option>
            @foreach($companies as $company)
                <option value="{{ $company->companyId }}" {{ old('companyId') == $company->companyId ? 'selected' : '' }}>
                    {{ $company->companyName }}
                </option>
            @endforeach
        </select>
        <br><br>

        <label>Validated:</label>
        <input type="checkbox" name="isValidated" value="1" {{ old('isValidated') ? 'checked' : '' }}><br><br>

        <label>Activated:</label>
        <input type="checkbox" name="isActivated" value="1" {{ old('isActivated') ? 'checked' : '' }}><br><br>

        <input type="hidden" name="userId" value="{{ auth()->id() }}">

        <button type="submit">Save Text Document</button>
    </form>
</div>

<a href="{{ route('documents.index') }}">Back to documents list</a>

<script>
    document.addEventListener('DOMContentLoaded', function() {
        const checkboxes = document.querySelectorAll('input[type="checkbox"][name="variables[]"]');
        const textarea = document.querySelector('textarea[name="content"]');

        checkboxes.forEach(cb => {
            cb.addEventListener('change', function() {
                if (this.checked && textarea) {
                    const placeholder = this.dataset.placeholder;
                    const currentContent = textarea.value;
                    textarea.value = currentContent + (currentContent ? ' ' : '') + placeholder;
                }
            });
        });
    });
</script>

</body>
</html>
