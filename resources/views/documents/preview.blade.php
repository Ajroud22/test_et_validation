@extends('layouts.app')

    <!DOCTYPE html>
<html>
<head>
    <title>{{ $document->docName }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 30px;
            background-color: #f5f7fa;
            color: #333;
        }
        h1 {
            color: #2c3e50;
            margin-bottom: 20px;
            border-bottom: 2px solid #2980b9;
            padding-bottom: 10px;
        }
        .content {
            background: white;
            padding: 20px;
            border-radius: 6px;
            box-shadow: 0 2px 6px rgba(0,0,0,0.1);
            white-space: pre-wrap;
            line-height: 1.5;
            font-size: 16px;
        }
    </style>
</head>
<body>

<h1>{{ $document->docName }}</h1>

<div class="content">
    {!! $document->content !!}
</div>

</body>
</html>
