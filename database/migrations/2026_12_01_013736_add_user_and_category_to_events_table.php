<?php // Abre la etiqueta PHP del archivo de migración.

use Illuminate\Database\Migrations\Migration; // Importa la clase base `Migration` de Laravel.
use Illuminate\Database\Schema\Blueprint; // Importa `Blueprint` para definir columnas y restricciones de tabla.
use Illuminate\Support\Facades\Schema; // Importa `Schema` para crear o modificar tablas en MySQL.

return new class extends Migration // Retorna una clase anónima que extiende `Migration`.
{
    public function up(): void // Ejecuta los cambios estructurales al correr `php artisan migrate`.
    {
        Schema::table('events', function (Blueprint $table) { // Abre la modificación sobre la tabla existente `events`.
            $table->foreignId('user_id') // Crea la columna `user_id` (`BIGINT UNSIGNED`) para referenciar a `users`.
                ->nullable() // Permite `NULL` temporalmente para no romper registros ya existentes.
                ->after('id') // Ubica `user_id` justo después de `id`.
                ->constrained() // Crea la restricción de clave foránea hacia `users(id)`.
                ->onDelete('cascade'); // Elimina los eventos asociados si se borra el usuario.

            $table->foreignId('category_id') // Crea la columna `category_id` (`BIGINT UNSIGNED`) para referenciar a `categories`.
                ->nullable() // Permite `NULL` temporalmente mientras se asignan categorías.
                ->after('user_id') // Ubica `category_id` inmediatamente después de `user_id`.
                ->constrained() // Crea la restricción de clave foránea hacia `categories(id)`.
                ->onDelete('cascade'); // Elimina los eventos de esa categoría si se borra la categoría.

            $table->dropColumn('category'); // Elimina la columna string antigua `category` para evitar choque con la relación `category()`.
        }); // Cierra la modificación de la tabla `events`.
    } // Cierra el método `up()`.

    public function down(): void // Revierte los cambios en orden inverso al ejecutar `php artisan migrate:rollback`.
    {
        Schema::table('events', function (Blueprint $table) { // Abre la tabla `events` para deshacer los cambios.
            $table->string('category')->nullable(); // Restaura la columna string `category` si se revierte la migración.

            $table->dropForeign(['category_id']); // Elimina la restricción de clave foránea de `category_id`.
            $table->dropColumn('category_id'); // Elimina la columna `category_id`.

            $table->dropForeign(['user_id']); // Elimina la restricción de clave foránea de `user_id`.
            $table->dropColumn('user_id'); // Elimina la columna `user_id`.
        }); // Cierra la reversión sobre `events`.
    } // Cierra el método `down()`.
}; // Cierra y retorna la migración.