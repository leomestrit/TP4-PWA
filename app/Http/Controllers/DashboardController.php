<?php

// Definimos el espacio de nombres donde Laravel ubica los controladores HTTP.
namespace App\Http\Controllers;

// Importamos el modelo Event para consultar los partidos en la base de datos.
use App\Models\Event;
// Importamos el modelo Category para pasar las categorías disponibles si hiciera falta.
use App\Models\Category;
// Importamos la clase Request para acceder al usuario autenticado desde la petición.
use Illuminate\Http\Request;
// Importamos Inertia para renderizar componentes de React desde el backend.
use Inertia\Inertia;

// Declaramos la clase DashboardController heredando del controlador base de Laravel.
class DashboardController extends Controller
{
    // Método invocables/principal que responde a la ruta GET /dashboard.
    public function index(Request $request)
    {
        // Obtenemos la instancia del usuario que actualmente tiene la sesión iniciada.
        $user = $request->user();

        // Iniciamos una consulta sobre Event cargando ansiosamente (eager loading) la relación 'category' y 'user'.
        $query = Event::with(['category', 'user'])
            // Ordenamos los resultados desde el más reciente al más antiguo por fecha de creación.
            ->latest();

        // Si el usuario tiene definido un rol y NO es 'admin', filtramos solo sus propios eventos.
        if (($user->role ?? 'organizer') !== 'admin') {
            // Aplicamos la cláusula WHERE user_id = id del usuario autenticado.
            $query->where('user_id', $user->id);
        }

        // Paginamos los resultados de a 10 registros por página conservando parámetros de URL.
        $events = $query->paginate(10)->withQueryString();

        // Retornamos la vista React ubicada en resources/js/Pages/Dashboard.jsx pasando los datos por props.
        return Inertia::render('Dashboard', [
            // Enviamos el objeto paginado de eventos (incluye data, links, current_page, last_page, etc.).
            'events' => $events,
            // Enviamos todas las categorías ordenadas alfabéticamente para filtros o formularios rápidos.
            'categories' => Category::orderBy('name')->get(),
        ]);
    }
}