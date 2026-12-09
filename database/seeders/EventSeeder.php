<?php // Abre la etiqueta PHP del seeder de eventos.

namespace Database\Seeders; // Define el namespace `Database\Seeders`.

use App\Models\Category; // Importa el modelo `Category` para obtener los IDs por nombre.
use App\Models\Event; // Importa el modelo `Event` para guardar o actualizar partidos.
use App\Models\User; // Importa el modelo `User` para asignar el `user_id`.
use Illuminate\Database\Seeder; // Importa la clase base `Seeder`.

class EventSeeder extends Seeder // Declara la clase `EventSeeder`.
{
    public function run(): void // Ejecuta la carga y vinculación de los 8 partidos.
    {
        $categoriesByName = Category::pluck('id', 'name'); // Crea el mapa ['Nombre' => id] desde `categories`.

        $adminId = User::where('email', 'admin@ascensoneuquino.local')->value('id') ?? User::value('id'); // Obtiene el ID del Administrador (o el primer usuario como respaldo).
        $organizerId = User::where('email', 'organizador@ascensoneuquino.local')->value('id') ?? $adminId; // Obtiene el ID del Organizador demo (o cae en el Admin si no existe).

        $events = [ // Arreglo con los 8 partidos repartidos entre Administrador y Organizador.
            [
                'user_id' => $adminId, // Vincula el partido al Administrador para probar permisos globales.
                'category_id' => $categoriesByName['LIFUNE A'] ?? null, // Asigna el ID de `LIFUNE A`.
                'title' => 'Maronese vs. Independiente de Neuquén', // Título del partido.
                'description' => "Fecha clave por el torneo local de LIFUNE. ¡Vení a alentar al 'Dino'! Zona de vestuarios y transmisión comunitaria.", // Descripción del partido.
                'date' => '2026-04-12', // Fecha en formato YYYY-MM-DD.
                'time' => '16:00 hs', // Horario del partido.
                'location' => 'Estadio Gigante del Barrio Don Bosco, Neuquén', // Cancha o estadio.
                'image' => 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80', // Imagen del partido.
                'price' => 0, // Precio numérico.
                'price_note' => 'Bono contribución opcional', // Nota de precio.
            ], // Fin partido 1.
            [
                'user_id' => $organizerId, // Vincula el partido al Organizador para probar edición/eliminación propia.
                'category_id' => $categoriesByName['Torneo Regional Federal'] ?? null, // Asigna el ID de `Torneo Regional Federal`.
                'title' => 'Alianza de Cutral Co vs. Petrolero Argentino', // Título del partido.
                'description' => 'El gran clásico de Comarca Petrolera. Partido imperdible de la categoría de ascenso con participación de hinchadas populares.', // Descripción.
                'date' => '2026-04-18', // Fecha del partido.
                'time' => '15:30 hs', // Horario.
                'location' => 'Coloso del Ruca Quimey, Cutral Co', // Ubicación.
                'image' => 'https://images.unsplash.com/photo-1518091043644-c1d445af5240?auto=format&fit=crop&w=600&q=80', // Imagen.
                'price' => 2000, // Precio numérico.
                'price_note' => null, // Sin nota adicional.
            ], // Fin partido 2.
            [
                'user_id' => $adminId, // Vincula al Administrador.
                'category_id' => $categoriesByName['Torneo Federal A'] ?? null, // Asigna el ID de `Torneo Federal A`.
                'title' => 'Cipolletti vs. Deportivo Rincón', // Título del partido.
                'description' => 'Encuentro vibrante por el ascenso. Cobertura especial con fotos y videos subidos por los hinchas desde la tribuna.', // Descripción.
                'date' => '2026-04-25', // Fecha del partido.
                'time' => '16:00 hs', // Horario.
                'location' => 'La Visera de Cemento, Río Negro / Neuquén', // Ubicación.
                'image' => 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=600&q=80', // Imagen.
                'price' => 3000, // Precio numérico.
                'price_note' => null, // Sin nota adicional.
            ], // Fin partido 3.
            [
                'user_id' => $organizerId, // Vincula al Organizador.
                'category_id' => $categoriesByName['LIFUNE B'] ?? null, // Asigna el ID de `LIFUNE B`.
                'title' => 'Centenario vs. Patagonia FC', // Título del partido.
                'description' => 'Fecha de inferiores y reserva. El semillero del fútbol neuquino se encuentra en la Colonia.', // Descripción.
                'date' => '2026-04-26', // Fecha del partido.
                'time' => '11:00 hs', // Horario.
                'location' => 'Cancha Municipal de Centenario', // Ubicación.
                'image' => 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=600&q=80', // Imagen.
                'price' => 0, // Precio numérico.
                'price_note' => 'Entrada libre', // Nota de precio.
            ], // Fin partido 4.
            [
                'user_id' => $adminId, // Vincula al Administrador.
                'category_id' => $categoriesByName['LIFUNE A'] ?? null, // Asigna el ID de `LIFUNE A`.
                'title' => 'Don Bosco vs. San Patricio del Chañar', // Título del partido.
                'description' => 'Duelo de necesitados en la tabla de posiciones de la Liga de Fútbol del Neuquén.', // Descripción.
                'date' => '2026-05-02', // Fecha del partido.
                'time' => '15:00 hs', // Horario.
                'location' => 'Estadio Zapala', // Ubicación.
                'image' => 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=600&q=80', // Imagen.
                'price' => 1500, // Precio numérico.
                'price_note' => null, // Sin nota adicional.
            ], // Fin partido 5.
            [
                'user_id' => $organizerId, // Vincula al Organizador.
                'category_id' => $categoriesByName['LIFUNE A'] ?? null, // Asigna el ID de `LIFUNE A`.
                'title' => 'Pacífico vs. Bicicross de Senillosa', // Título del partido.
                'description' => 'Fecha apasionante del torneo oficial. Vení a disfrutar del fútbol de barrio con cantito y tribuna.', // Descripción.
                'date' => '2026-05-09', // Fecha del partido.
                'time' => '16:00 hs', // Horario.
                'location' => 'Cancha del Club Pacífico, Neuquén Capital', // Ubicación.
                'image' => 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=600&q=80', // Imagen.
                'price' => 2000, // Precio numérico.
                'price_note' => null, // Sin nota adicional.
            ], // Fin partido 6.
            [
                'user_id' => $adminId, // Vincula al Administrador.
                'category_id' => $categoriesByName['Torneo Federal A'] ?? null, // Asigna el ID de `Torneo Federal A`.
                'title' => 'Deportivo Rincón vs. Sol de Mayo', // Título del partido.
                'description' => 'El León del Norte busca consolidarse en los puestos de arriba del ascenso federal.', // Descripción.
                'date' => '2026-05-15', // Fecha del partido.
                'time' => '15:30 hs', // Horario.
                'location' => 'Estadio El Coihue, Rincón de los Sauces', // Ubicación.
                'image' => 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=600&q=80', // Imagen.
                'price' => 2500, // Precio numérico.
                'price_note' => null, // Sin nota adicional.
            ], // Fin partido 7.
            [
                'user_id' => $adminId, // Vincula al Administrador.
                'category_id' => $categoriesByName['LIFUNE B'] ?? null, // Asigna el ID de `LIFUNE B`.
                'title' => 'Patagonia vs. Independiente (Neuquén)', // Título del partido.
                'description' => 'Encuentro de juveniles y primera local con puestos de comida y feria partidaria.', // Descripción.
                'date' => '2026-05-22', // Fecha del partido.
                'time' => '14:00 hs', // Horario.
                'location' => 'Predio La Chacra, Neuquén', // Ubicación.
                'image' => 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=600&q=80', // Imagen.
                'price' => 0, // Precio numérico.
                'price_note' => null, // Sin nota adicional.
            ], // Fin partido 8.
        ]; // Fin arreglo `$events`.

        foreach ($events as $event) { // Recorre cada partido.
            Event::updateOrCreate( // Actualiza si ya existe por `title` o crea uno nuevo.
                ['title' => $event['title']], // Criterio para no duplicar registros.
                $event // Valores a guardar.
            ); // Fin `updateOrCreate`.
        } // Fin `foreach`.
    } // Fin `run()`.
} // Fin clase `EventSeeder`.