<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class VariableFactory extends Factory
{
    public function definition(): array
    {
        $types = ['text', 'number', 'date', 'email', 'phone'];
        
        return [
            'varKey' => $this->faker->words(2, true),
            'varDescription' => $this->faker->text(200),
            'variableType' => $this->faker->randomElement($types),
        ];
    }
}
