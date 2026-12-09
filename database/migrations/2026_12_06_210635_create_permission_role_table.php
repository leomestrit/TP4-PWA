<?php // Abre la etiqueta PHP del archivo de migración.

use Illuminate\Database\Migrations\Migration; // Importa la clase base `Migration`.
use Illuminate\Database\Schema\Blueprint; // Importa `Blueprint` para definir columnas y claves foráneas.
use Illuminate\Support\Facades\Schema; // Importa `Schema` para crear la tabla pivote.

return new class extends Migration // Retorna la migración anónima.
{
    public function up(): void // Crea la tabla pivote `permission_role`.
    {
        Schema::create('permission_role', function (Blueprint $table) { // Crea la tabla `permission_role`.
            $table->id(); // Crea la clave primaria `id` de la relación permiso-rol.
            $table->foreignId('permission_id')->constrained()->cascadeOnDelete(); // FK a `permissions.id` con borrado en cascada.
            $table->foreignId('role_id')->constrained()->cascadeOnDelete(); // FK a `roles.id` con borrado en cascada.
            $table->timestamps(); // Agrega `created_at` y `updated_at`.
            $table->unique(['permission_id', 'role_id']); // Evita duplicar el mismo permiso dentro de un mismo rol.
        }); // Cierra la definición de la tabla `permission_role`.
    } // Cierra el método `up()`.

    public function down(): void // Revierte la tabla pivote `permission_role`.
    {
        Schema::dropIfExists('permission_role'); // Elimina `permission_role` si existe.
    } // Cierra el método `down()`.
}; // Cierra y retorna la clase de migración.