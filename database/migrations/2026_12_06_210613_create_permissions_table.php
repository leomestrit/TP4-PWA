<?php // Abre la etiqueta PHP del archivo de migración.

use Illuminate\Database\Migrations\Migration; // Importa la clase base `Migration`.
use Illuminate\Database\Schema\Blueprint; // Importa `Blueprint` para definir la estructura de la tabla.
use Illuminate\Support\Facades\Schema; // Importa `Schema` para operar sobre el esquema de la base de datos.

return new class extends Migration // Retorna la migración anónima.
{
    public function up(): void // Ejecuta la creación de la tabla `permissions`.
    {
        Schema::create('permissions', function (Blueprint $table) { // Crea la tabla `permissions`.
            $table->id(); // Crea la clave primaria autoincremental `id`.
            $table->string('name')->unique(); // Crea el identificador único del permiso (ej. `events.delete.any`).
            $table->string('label'); // Crea una descripción legible del permiso para administración o documentación.
            $table->timestamps(); // Agrega las columnas `created_at` y `updated_at`.
        }); // Cierra la definición de la tabla `permissions`.
    } // Cierra el método `up()`.

    public function down(): void // Revierte la creación de la tabla `permissions`.
    {
        Schema::dropIfExists('permissions'); // Elimina la tabla `permissions` si existe.
    } // Cierra el método `down()`.
}; // Cierra y retorna la clase de migración.