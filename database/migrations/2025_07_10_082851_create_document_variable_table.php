<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('document_variable', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('docId');
            $table->unsignedBigInteger('varId');
            $table->timestamps();

            $table->foreign('docId')->references('docId')->on('documents')->onDelete('cascade');
            $table->foreign('varId')->references('varId')->on('variables')->onDelete('cascade');
        });


    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('document_variable');
    }
};
