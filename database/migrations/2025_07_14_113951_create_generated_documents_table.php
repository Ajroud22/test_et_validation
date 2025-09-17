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
        Schema::create('generated_documents', function (Blueprint $table) {
            $table->id('genId');
            $table->unsignedBigInteger('template_id'); // Ref to template docId
            $table->unsignedBigInteger('user_id');     // Owner who generated it
            $table->json('variables');                 // JSON of filled variables
            $table->longText('content');

            $table->unsignedBigInteger('createdBy')->nullable();
            $table->unsignedBigInteger('updatedBy')->nullable();
            $table->unsignedBigInteger('deletedBy')->nullable();

            $table->timestamps();
            $table->softDeletes();

            $table->foreign('template_id')->references('docId')->on('documents')->onDelete('cascade');
            $table->foreign('user_id')->references('userId')->on('users')->onDelete('cascade');
        });

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('generated_documents');
    }
};
