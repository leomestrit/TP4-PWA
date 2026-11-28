<?php

namespace Database\Seeders;

use App\Models\Event;
use Illuminate\Database\Seeder;

class EventSeeder extends Seeder
{
    public function run(): void
    {
        $events = [
            [
                'title' => 'Maronese vs. Independiente de Neuquén',
                'description' => "Fecha clave por el torneo local de LIFUNE. ¡Vení a alentar al 'Dino'! Zona de vestuarios y transmisión comunitaria.",
                'category' => 'LIFUNE A',
                'date' => '2026-04-12',
                'time' => '16:00 hs',
                'location' => 'Estadio Gigante del Barrio Don Bosco, Neuquén',
                'image' => 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80',
                'price' => 0,
                'price_note' => 'Bono contribución opcional',
            ],
            [
                'title' => 'Alianza de Cutral Co vs. Petrolero Argentino',
                'description' => 'El gran clásico de Comarca Petrolera. Partido imperdible de la categoría de ascenso con participación de hinchadas populares.',
                'category' => 'Torneo Regional Federal',
                'date' => '2026-04-18',
                'time' => '15:30 hs',
                'location' => 'Coloso del Ruca Quimey, Cutral Co',
                'image' => 'https://images.unsplash.com/photo-1518091043644-c1d445af5240?auto=format&fit=crop&w=600&q=80',
                'price' => 2000,
                'price_note' => null,
            ],
            [
                'title' => 'Cipolletti vs. Deportivo Rincón',
                'description' => 'Encuentro vibrante por el ascenso. Cobertura especial con fotos y videos subidos por los hinchas desde la tribuna.',
                'category' => 'Torneo Federal A',
                'date' => '2026-04-25',
                'time' => '16:00 hs',
                'location' => 'La Visera de Cemento, Río Negro / Neuquén',
                'image' => 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=600&q=80',
                'price' => 3000,
                'price_note' => null,
            ],
            [
                'title' => 'Centenario vs. Patagonia FC',
                'description' => 'Fecha de inferiores y reserva. El semillero del fútbol neuquino se encuentra en la Colonia.',
                'category' => 'LIFUNE B',
                'date' => '2026-04-26',
                'time' => '11:00 hs',
                'location' => 'Cancha Municipal de Centenario',
                'image' => 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=600&q=80',
                'price' => 0,
                'price_note' => 'Entrada libre',
            ],
            [
                'title' => 'Don Bosco vs. San Patricio del Chañar',
                'description' => 'Duelo de necesitados en la tabla de posiciones de la Liga de Fútbol del Neuquén.',
                'category' => 'LIFUNE A',
                'date' => '2026-05-02',
                'time' => '15:00 hs',
                'location' => 'Estadio Zapala',
                'image' => 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=600&q=80',
                'price' => 1500,
                'price_note' => null,
            ],
            [
                'title' => 'Pacífico vs. Bicicross de Senillosa',
                'description' => 'Fecha apasionante del torneo oficial. Vení a disfrutar del fútbol de barrio con cantito y tribuna.',
                'category' => 'LIFUNE A',
                'date' => '2026-05-09',
                'time' => '16:00 hs',
                'location' => 'Cancha del Club Pacífico, Neuquén Capital',
                'image' => 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=600&q=80',
                'price' => 2000,
                'price_note' => null,
            ],
            [
                'title' => 'Deportivo Rincón vs. Sol de Mayo',
                'description' => 'El León del Norte busca consolidarse en los puestos de arriba del ascenso federal.',
                'category' => 'Torneo Federal A',
                'date' => '2026-05-15',
                'time' => '15:30 hs',
                'location' => 'Estadio El Coihue, Rincón de los Sauces',
                'image' => 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=600&q=80',
                'price' => 2500,
                'price_note' => null,
            ],
            [
                'title' => 'Patagonia vs. Independiente (Neuquén)',
                'description' => 'Encuentro de juveniles y primera local con puestos de comida y feria partidaria.',
                'category' => 'LIFUNE B',
                'date' => '2026-05-22',
                'time' => '14:00 hs',
                'location' => 'Predio La Chacra, Neuquén',
                'image' => 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=600&q=80',
                'price' => 0,
                'price_note' => null,
            ],
        ];

        foreach ($events as $event) {
            Event::create($event);
        }
    }
}
