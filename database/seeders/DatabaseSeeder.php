<?php // Abre la etiqueta PHP del archivo `DatabaseSeeder`.

namespace Database\Seeders; // Define el namespace `Database\Seeders` donde viven los seeders de Laravel.

use Illuminate\Database\Console\Seeds\WithoutModelEvents; // Importa el trait para deshabilitar eventos de modelos durante el seeding.
use Illuminate\Database\Seeder; // Importa la clase base `Seeder` de Laravel.

class DatabaseSeeder extends Seeder // Declara la clase principal `DatabaseSeeder` ejecutada por `php artisan db:seed` o `--seed`.
{
    use WithoutModelEvents; // Evita disparar observers o eventos de Eloquent mientras se cargan los datos iniciales.

    public function run(): void // Define el método principal que orquesta todos los seeders del proyecto.
    {
        $this->call([ // Ejecuta los seeders en el orden estricto de sus dependencias relacionales.
            RolePermissionSeeder::class, // 1°: Crea roles, permisos y los usuarios base (Administrador y Organizador).
            CategorySeeder::class, // 2°: Crea las categorías de torneos (`LIFUNE A`, `LIFUNE B`, etc.).
            EventSeeder::class, // 3°: Crea los partidos vinculando `user_id` y `category_id` ya existentes[cite: 1].
        ]); // Cierra la llamada `$this->call()`.
    } // Cierra el método `run()`.
} // Cierra la clase `DatabaseSeeder`.