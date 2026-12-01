<?php // Abre la etiqueta PHP del archivo de migración.

use Illuminate\Database\Migrations\Migration; // Importa la clase base de migraciones.
use Illuminate\Database\Schema\Blueprint; // Importa Blueprint para alterar columnas.
use Illuminate\Support\Facades\Schema; // Importa Schema para modificar la tabla en MySQL.

return new class extends Migration // Retorna la clase anónima de migración.
{
    public function up(): void // Agrega las columnas faltantes en `categories`.
    {
        Schema::table('categories', function (Blueprint $table) { // Abre la tabla existente `categories`.
            $table->string('name')->nullable(); // Agrega la columna `name` permitiendo NULL inicialmente.
            $table->text('description')->nullable(); // Agrega `description` si no existía en la tabla.
        }); // Cierra la modificación de `categories`.
    } // Cierra `up()`.

    public function down(): void // Revierte las columnas agregadas si se hace rollback.
    {
        Schema::table('categories', function (Blueprint $table) { // Abre `categories` para revertir.
            $table->dropColumn(['name', 'description']); // Elimina las columnas agregadas en `up()`.
        }); // Cierra la reversión.
    } // Cierra `down()`.
}; // Cierra y retorna la migración.