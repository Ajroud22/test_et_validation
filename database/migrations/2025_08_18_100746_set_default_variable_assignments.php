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
        // Set default empty array for existing documents
        DB::table('documents')
            ->whereNull('variable_assignments')
            ->update(['variable_assignments' => json_encode([])]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Reset variable_assignments to null
        DB::table('documents')->update(['variable_assignments' => null]);
    }
};