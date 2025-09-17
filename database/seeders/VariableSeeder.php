<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Variable;

class VariableSeeder extends Seeder
{
    public function run(): void
    {
        $variables = [
            // Text variables
            ['varKey' => 'nom', 'varDescription' => 'Client name', 'variableType' => 'text'],
            ['varKey' => 'nom_du_client', 'varDescription' => 'Customer name', 'variableType' => 'text'],
            ['varKey' => 'client_name', 'varDescription' => 'Client name (English)', 'variableType' => 'text'],
            ['varKey' => 'company_name', 'varDescription' => 'Company name', 'variableType' => 'text'],
            ['varKey' => 'address', 'varDescription' => 'Address', 'variableType' => 'text'],
            ['varKey' => 'description', 'varDescription' => 'Description', 'variableType' => 'text'],
            
            // Number variables
            ['varKey' => 'prix', 'varDescription' => 'Price', 'variableType' => 'number'],
            ['varKey' => 'price', 'varDescription' => 'Price (English)', 'variableType' => 'number'],
            ['varKey' => 'amount', 'varDescription' => 'Amount', 'variableType' => 'number'],
            ['varKey' => 'total', 'varDescription' => 'Total amount', 'variableType' => 'number'],
            ['varKey' => 'quantity', 'varDescription' => 'Quantity', 'variableType' => 'number'],
            ['varKey' => 'age', 'varDescription' => 'Age', 'variableType' => 'number'],
            
            // Date variables
            ['varKey' => 'date', 'varDescription' => 'Date', 'variableType' => 'date'],
            ['varKey' => 'date_contrat', 'varDescription' => 'Contract date', 'variableType' => 'date'],
            ['varKey' => 'date_facture', 'varDescription' => 'Invoice date', 'variableType' => 'date'],
            ['varKey' => 'start_date', 'varDescription' => 'Start date', 'variableType' => 'date'],
            ['varKey' => 'end_date', 'varDescription' => 'End date', 'variableType' => 'date'],
            ['varKey' => 'birth_date', 'varDescription' => 'Birth date', 'variableType' => 'date'],
            
            // Email variables
            ['varKey' => 'email', 'varDescription' => 'Email address', 'variableType' => 'email'],
            ['varKey' => 'client_email', 'varDescription' => 'Client email', 'variableType' => 'email'],
            ['varKey' => 'contact_email', 'varDescription' => 'Contact email', 'variableType' => 'email'],
            
            // Phone variables
            ['varKey' => 'phone', 'varDescription' => 'Phone number', 'variableType' => 'phone'],
            ['varKey' => 'telephone', 'varDescription' => 'Telephone number', 'variableType' => 'phone'],
            ['varKey' => 'mobile', 'varDescription' => 'Mobile number', 'variableType' => 'phone'],
        ];

        foreach ($variables as $variable) {
            Variable::firstOrCreate(
                ['varKey' => $variable['varKey']],
                $variable
            );
        }
    }
}