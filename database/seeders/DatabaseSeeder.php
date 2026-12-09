<?php // Abre la etiqueta PHP del seeder principal.

namespace Database\Seeders; // Define el namespace de los seeders.

use Illuminate\Database\Seeder; // Importa la clase base Seeder.

class DatabaseSeeder extends Seeder // Declara la clase principal DatabaseSeeder.
{
    public function run(): void // Ejecuta todos los seeders en el orden requerido por las dependencias.
    {
        $this->call([ // Llama secuencialmente a los seeders del proyecto.
            RolePermissionSeeder::class, // 1. Crea roles, permisos y usuarios (Administrador y Organizador).
            CategorySeeder::class, // 2. Carga las categorías de torneos/partidos.
            EventSeeder::class, // 3. Crea los eventos vinculándolos con usuarios y categorías existentes.
        ]); // Cierra el arreglo de seeders.
    } // Cierra el método run().
} // Cierra DatabaseSeeder.