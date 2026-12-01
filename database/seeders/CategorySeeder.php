<?php // Abre la etiqueta PHP del archivo del seeder.

namespace Database\Seeders; // Define el namespace `Database\Seeders` donde viven los seeders de Laravel.

use App\Models\Category; // Importa el modelo Eloquent `Category` para insertar registros en `categories`.
use Illuminate\Database\Seeder; // Importa la clase base `Seeder` de Laravel.
use Illuminate\Support\Str; // Importa la clase `Str` para generar slugs limpios automáticamente.

class CategorySeeder extends Seeder // Declara la clase `CategorySeeder` que extiende `Seeder`.
{
    public function run(): void // Método principal ejecutado al correr el seeder.
    {
        $categories = [ // Define un arreglo con las categorías de torneos del proyecto.
            [
                'name' => 'LIFUNE A', // Nombre visible de la primera categoría.
                'slug' => Str::slug('LIFUNE A'), // Genera el slug `lifune-a` a partir del nombre.
                'description' => 'Primera división de la Liga de Fútbol del Neuquén.', // Descripción de la categoría.
            ], // Cierra el primer elemento del arreglo.
            [
                'name' => 'LIFUNE B', // Nombre visible de la segunda categoría.
                'slug' => Str::slug('LIFUNE B'), // Genera el slug `lifune-b`.
                'description' => 'Categoría de ascenso de la Liga de Fútbol del Neuquén.', // Descripción de la categoría.
            ], // Cierra el segundo elemento.
            [
                'name' => 'Torneo Regional Federal', // Nombre de la tercera categoría.
                'slug' => Str::slug('Torneo Regional Federal'), // Genera el slug `torneo-regional-federal`.
                'description' => 'Competencia regional hacia el ascenso del fútbol argentino.', // Descripción de la categoría.
            ], // Cierra el tercer elemento.
            [
                'name' => 'Torneo Federal A', // Nombre de la cuarta categoría.
                'slug' => Str::slug('Torneo Federal A'), // Genera el slug `torneo-federal-a`.
                'description' => 'Categoría nacional del Consejo Federal con equipos de la región.', // Descripción de la categoría.
            ], // Cierra el cuarto elemento.
        ]; // Cierra el arreglo `$categories`.

        foreach ($categories as $category) { // Recorre cada categoría definida en el arreglo.
            Category::firstOrCreate( // Busca por `slug` o crea la categoría si aún no existe para evitar duplicados.
                ['slug' => $category['slug']], // Criterio de búsqueda único para identificar si ya está cargada.
                $category // Datos a insertar si no existe un registro con ese `slug`.
            ); // Cierra la llamada a `firstOrCreate`.
        } // Cierra el bucle `foreach`.
    } // Cierra el método `run()`.
} // Cierra la clase `CategorySeeder`.