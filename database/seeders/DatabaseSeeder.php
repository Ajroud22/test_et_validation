<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Company;
use App\Models\User;
use App\Models\Document;
use App\Models\Type;
use App\Models\Language;
use App\Models\Variable;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create some companies
        $companies = Company::factory(10)->create();

        // Create some users
        $users = User::factory(10)->create();

        // Create some types and languages
        $types = Type::factory(5)->create();
        $languages = Language::factory(5)->create();

        // Create variables using seeder for consistent test data
        $this->call(VariableSeeder::class);
        
        // Get all variables for document association
        $variables = Variable::all();

        // Create documents, link them properly
        Document::factory(20)->make()->each(function ($document) use ($users, $companies, $types, $languages, $variables) {
            // Pick one of each, randomly
            $randomUser = $users->random();

            $document->userId = $randomUser->userId;
            $document->companyId = $companies->random()->companyId;
            $document->typeId = $types->random()->typeId;
            $document->langId = $languages->random()->langId;

            // Assign createdBy, updatedBy, deletedBy (deletedBy null 90% of the time)
            $document->createdBy = $randomUser->username ?? $randomUser->name;
            $document->updatedBy = $randomUser->username ?? $randomUser->name;
            $document->deletedBy = (rand(1, 10) === 1) ? ($randomUser->username ?? $randomUser->name) : null;

            $document->save();

            // Attach variables
            $variableIds = $variables->random(rand(3, 5))->pluck('varId')->toArray();
            $document->variables()->attach($variableIds);
        });
    }
}
