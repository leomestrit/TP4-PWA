<?php // Abre la etiqueta PHP del controlador.

namespace App\Http\Controllers; // Define el namespace donde Laravel ubica los controladores HTTP[cite: 1].

use App\Models\Category; // Importa el modelo Category para pasar las categorías al panel[cite: 1].
use App\Models\Event; // Importa el modelo Event para consultar los eventos en la base de datos[cite: 1].
use Illuminate\Http\Request; // Importa Request para acceder al usuario autenticado desde la petición[cite: 1].
use Illuminate\Support\Facades\Gate; // Importa Gate para verificar la autorización contra EventPolicy.
use Inertia\Inertia; // Importa Inertia para renderizar vistas React enviando props desde Laravel[cite: 1].

class DashboardController extends Controller // Declara la clase DashboardController extendiendo Controller[cite: 1].
{
    public function index(Request $request) // Maneja la petición GET /dashboard para cargar el panel privado[cite: 1].
    {
        $user = $request->user(); // Obtiene la instancia del usuario que tiene la sesión iniciada[cite: 1].

        Gate::authorize('viewAny', Event::class); // Verifica en EventPolicy@viewAny que el usuario tenga permiso para ver el panel.

        $query = Event::with(['category', 'user']) // Inicia la consulta sobre Event cargando category y user[cite: 1].
            ->latest(); // Ordena los eventos desde el más reciente al más antiguo[cite: 1].

        if (! $user->hasPermission('events.view.any')) { // Consulta en BD si el usuario NO tiene permiso global para ver cualquier evento.
            $query->where('user_id', $user->id); // Filtra únicamente los eventos cuyo user_id coincide con el usuario autenticado[cite: 1].
        } // Cierra la condición de filtrado por propiedad.

        $events = $query->paginate(10)->withQueryString(); // Pagina de a 10 eventos por página conservando parámetros de URL[cite: 1].

        return Inertia::render('Dashboard', [ // Renderiza resources/js/Pages/Dashboard.jsx pasando los datos por props[cite: 1].
            'events' => $events, // Envía el paginador de eventos filtrado según el rol/permiso del usuario[cite: 1].
            'categories' => Category::orderBy('name')->get(), // Envía todas las categorías ordenadas alfabéticamente[cite: 1].
        ]); // Cierra Inertia::render().
    } // Cierra index().
} // Cierra la clase DashboardController.