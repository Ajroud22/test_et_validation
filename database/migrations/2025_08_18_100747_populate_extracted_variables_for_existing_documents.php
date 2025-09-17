<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Set default empty array for extracted_variables where null
        DB::table('documents')
            ->whereNull('extracted_variables')
            ->update(['extracted_variables' => json_encode([])]);
            
        // For documents that have content, try to extract variables from it
        $documents = DB::table('documents')
            ->whereNotNull('content')
            ->where('extracted_variables', '[]')
            ->get();
            
        foreach ($documents as $document) {
            // Extract variables from content using regex {{variableName}}
            preg_match_all('/\{\{([^}]+)\}\}/', $document->content, $matches);
            
            if (!empty($matches[1])) {
                $extractedVars = array_unique($matches[1]);
                
                DB::table('documents')
                    ->where('docId', $document->docId)
                    ->update(['extracted_variables' => json_encode($extractedVars)]);
            }
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Reset extracted_variables to null for documents that were updated
        DB::table('documents')
            ->where('extracted_variables', '[]')
            ->update(['extracted_variables' => null]);
    }
};