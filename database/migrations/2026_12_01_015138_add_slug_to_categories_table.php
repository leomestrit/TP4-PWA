<?php // Abre la etiqueta PHP del archivo de migración.

use Illuminate\Database\Migrations\Migration; // Importa la clase base de migraciones.
use Illuminate\Database\Schema\Blueprint; // Importa Blueprint para alterar columnas.
use Illuminate\Support\Facades\Schema; // Importa Schema para modificar la tabla en MySQL.

return new class extends Migration // Retorna la clase anónima de migración.
{
    public function up(): void // Agrega la columna `slug` sin exigir la posición tras `name`.
    {
        Schema::table('categories', function (Blueprint $table) { // Modifica la tabla existente `categories`.
            $table->string('slug')->nullable()->unique(); // Crea `slug` único y nullable sin depender de `after('name')`.
        }); // Cierra la modificación de `categories`.
    } // Cierra `up()`.

    public function down(): void // Revierte la columna `slug` en un rollback.
    {
        Schema::table('categories', function (Blueprint $table) { // Abre la tabla `categories` para revertir.
            $table->dropUnique(['slug']); // Elimina el índice único de `slug`.
            $table->dropColumn('slug'); // Elimina la columna `slug`.
        }); // Cierra la reversión.
    } // Cierra `down()`.
}; // Cierra y retorna la migración.