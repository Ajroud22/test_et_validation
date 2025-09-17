<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class CompanyFactory extends Factory
{
    public function definition(): array
    {
        return [
            'companyName' => $this->faker->company,
            'companyDescription' => $this->faker->text(200),
        ];
    }
}
