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
        Schema::create('documents', function (Blueprint $table) {
            $table->id('docId');
            $table->string('docName');
            $table->date('uploadDate');
            $table->boolean('isValidated')->default(false);
            $table->boolean('isActivated')->default(false);
            $table->string('updatedBy')->nullable();
            $table->string('createdBy')->nullable();
            $table->string('deletedBy')->nullable();
            $table->longText('content')->nullable();


            // Foreign keys
            $table->unsignedBigInteger('userId');
            $table->unsignedBigInteger('companyId');
            $table->unsignedBigInteger('typeId');
            $table->unsignedBigInteger('langId');

            $table->timestamps();

            // Relationships
            $table->foreign('userId')->references('userId')->on('users');
            $table->foreign('companyId')->references('companyId')->on('companies');
            $table->foreign('typeId')->references('typeId')->on('types');
            $table->foreign('langId')->references('langId')->on('languages');
        });

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('documents');
    }
};
