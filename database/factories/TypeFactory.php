<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class TypeFactory extends Factory
{
    public function definition(): array
    {
        return [
            'typeName' => $this->faker->sentence,
            'typeDescription' => $this->faker->text(200),
        ];
    }
}
