<?php // Abre la etiqueta PHP del archivo de migración.

use Illuminate\Database\Migrations\Migration; // Importa la clase base `Migration` de Laravel.
use Illuminate\Database\Schema\Blueprint; // Importa `Blueprint` para definir columnas e índices de la tabla.
use Illuminate\Support\Facades\Schema; // Importa la fachada `Schema` para crear o modificar tablas.

return new class extends Migration // Retorna una clase anónima que extiende `Migration`.
{
    public function up(): void // Define los cambios que se aplican al ejecutar `php artisan migrate`.
    {
        Schema::create('roles', function (Blueprint $table) { // Crea la tabla `roles` en la base de datos.
            $table->id(); // Crea la clave primaria autoincremental `id` (`BIGINT UNSIGNED`).
            $table->string('name')->unique(); // Crea el nombre único del rol (ej. `admin`, `organizer`).
            $table->string('label'); // Crea una etiqueta legible para mostrar en interfaz (ej. `Administrador`, `Organizador`).
            $table->timestamps(); // Crea las columnas `created_at` y `updated_at` gestionadas por Eloquent.
        }); // Cierra la definición de columnas de la tabla `roles`.
    } // Cierra el método `up()`.

    public function down(): void // Define cómo revertir esta migración al hacer rollback o `migrate:fresh`.
    {
        Schema::dropIfExists('roles'); // Elimina la tabla `roles` si existe.
    } // Cierra el método `down()`.
}; // Cierra y retorna la clase de migración.