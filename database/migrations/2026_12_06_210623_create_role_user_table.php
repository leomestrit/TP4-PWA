<?php // Abre la etiqueta PHP del archivo de migración.

use Illuminate\Database\Migrations\Migration; // Importa la clase base `Migration`.
use Illuminate\Database\Schema\Blueprint; // Importa `Blueprint` para definir columnas y claves foráneas.
use Illuminate\Support\Facades\Schema; // Importa `Schema` para crear la tabla pivote.

return new class extends Migration // Retorna la migración anónima.
{
    public function up(): void // Crea la tabla pivote `role_user`.
    {
        Schema::create('role_user', function (Blueprint $table) { // Crea la tabla `role_user`.
            $table->id(); // Crea el identificador `id` de cada registro de asignación.
            $table->foreignId('role_id')->constrained()->cascadeOnDelete(); // FK a `roles.id`; borra asignaciones si se borra el rol.
            $table->foreignId('user_id')->constrained()->cascadeOnDelete(); // FK a `users.id`; borra asignaciones si se borra el usuario.
            $table->timestamps(); // Registra `created_at` y `updated_at` de la asignación.
            $table->unique(['role_id', 'user_id']); // Evita asignar exactamente el mismo rol dos veces al mismo usuario.
        }); // Cierra la definición de la tabla `role_user`.
    } // Cierra el método `up()`.

    public function down(): void // Elimina la tabla pivote `role_user`.
    {
        Schema::dropIfExists('role_user'); // Borra `role_user` si existe.
    } // Cierra el método `down()`.
}; // Cierra y retorna la clase de migración.