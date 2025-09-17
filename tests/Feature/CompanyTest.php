<?php

namespace Tests\Feature;

use App\Models\Company;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CompanyTest extends TestCase
{
use RefreshDatabase;

    public function test_can_create_company()
    {
        $data = [
            'companyName' => 'Test Company',
            'companyDescription' => 'This is a test company description.',
        ];

        $response = $this->postJson('/api/companies', $data);

        $response->assertStatus(201);

        // Assert JSON response contains both fields
        $response->assertJsonFragment([
            'companyName' => 'Test Company',
            'companyDescription' => 'This is a test company description.',
        ]);

        // Assert database has both fields saved
        $this->assertDatabaseHas('companies', [
            'companyName' => 'Test Company',
            'companyDescription' => 'This is a test company description.',
        ]);
    }

}
