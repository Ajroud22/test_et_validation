<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class DocumentFactory extends Factory
{
    public function definition()
    {
        return [
            'docName' => $this->faker->word(),
            'uploadDate' => $this->faker->date(),
            'isValidated' => $this->faker->boolean(20), // 20% chance true
            'isActivated' => $this->faker->boolean(80), // 80% chance true

            // Don't create related models here — assign in seeder
            'userId' => null,
            'companyId' => null,
            'typeId' => null,
            'langId' => null,

            // createdBy, updatedBy, deletedBy will be assigned in seeder
            'createdBy' => null,
            'updatedBy' => null,
            'deletedBy' => null,
        ];
    }
}
