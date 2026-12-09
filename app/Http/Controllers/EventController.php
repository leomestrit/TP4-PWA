<?php // Abre la etiqueta PHP del controlador.

namespace App\Http\Controllers; // Define el namespace de los controladores HTTP de Laravel[cite: 2].

use App\Models\Category; // Importa el modelo Category para listar categorías en filtros y formularios[cite: 2].
use App\Models\Event; // Importa el modelo Event para consultar y manipular eventos en la base de datos[cite: 2].
use Illuminate\Http\Request; // Importa Request para acceder a filtros, archivos y usuario autenticado[cite: 2].
use Illuminate\Support\Facades\Gate; // Importa Gate para evaluar las reglas de EventPolicy en el servidor.
use Illuminate\Support\Facades\Storage; // Importa Storage para gestionar y borrar archivos en el disco público[cite: 2].
use Inertia\Inertia; // Importa Inertia para renderizar componentes React pasando props desde Laravel[cite: 2].

class EventController extends Controller // Declara la clase EventController extendiendo Controller[cite: 2].
{
    public function index(Request $request) // Muestra el listado público paginado de eventos con filtros[cite: 2].
    {
        $query = Event::with(['category', 'user']) // Inicia la consulta cargando relaciones category y user[cite: 2].
            ->orderBy('date', 'asc'); // Ordena los eventos por fecha de forma ascendente[cite: 2].

        if ($request->filled('search')) { // Verifica si se envió un término de búsqueda en la query string[cite: 2].
            $search = $request->input('search'); // Obtiene el texto buscado por el usuario[cite: 2].
            $query->where(function ($q) use ($search) { // Agrupa condiciones OR para buscar en título o ubicación[cite: 2].
                $q->where('title', 'like', "%{$search}%") // Filtra coincidencias parciales en el título[cite: 2].
                    ->orWhere('location', 'like', "%{$search}%"); // O coincidencias parciales en la ubicación[cite: 2].
            }); // Cierra el grupo de condiciones de búsqueda[cite: 2].
        } // Cierra la verificación del parámetro search[cite: 2].

        if ($request->filled('category') && $request->input('category') !== 'Todos') { // Filtra si hay categoría activa distinta de 'Todos'[cite: 2].
            $categoryFilter = $request->input('category'); // Captura el ID o nombre de la categoría seleccionada[cite: 2].
            $query->where(function ($q) use ($categoryFilter) { // Agrupa la condición por clave foránea o nombre de relación[cite: 2].
                if (is_numeric($categoryFilter)) { // Si el filtro es numérico, compara contra category_id[cite: 2].
                    $q->where('category_id', $categoryFilter); // Filtra eventos por el ID de categoría[cite: 2].
                } else { // Si es un nombre de categoría en texto...[cite: 2]
                    $q->whereHas('category', function ($catQuery) use ($categoryFilter) { // Busca en la tabla categories relacionada[cite: 2].
                        $catQuery->where('name', $categoryFilter); // Coincide por el nombre de la categoría[cite: 2].
                    }); // Cierra whereHas[cite: 2].
                } // Cierra el condicional numérico/texto[cite: 2].
            }); // Cierra el grupo de filtro por categoría[cite: 2].
        } // Cierra la verificación del filtro category[cite: 2].

        $events = $query->paginate(6)->withQueryString(); // Pagina de a 6 eventos y conserva search/category en los enlaces[cite: 2].

        return Inertia::render('Events/Index', [ // Renderiza resources/js/Pages/Events/Index.jsx[cite: 2].
            'events' => $events, // Envía el paginador de eventos[cite: 2].
            'categories' => Category::orderBy('name')->get(), // Envía las categorías ordenadas alfabéticamente[cite: 2].
            'filters' => $request->only(['search', 'category']), // Devuelve los filtros activos para sincronizar la UI[cite: 2].
        ]); // Cierra Inertia::render de index[cite: 2].
    } // Cierra index().

    public function show(Event $event) // Muestra el detalle de un evento específico mediante Route Model Binding[cite: 2].
    {
        $event->load(['category', 'user']); // Carga las relaciones category y user sobre el evento resuelto[cite: 2].

        return Inertia::render('Events/Show', [ // Renderiza resources/js/Pages/Events/Show.jsx[cite: 2].
            'event' => $event, // Pasa el evento con sus relaciones cargadas[cite: 2].
        ]); // Cierra Inertia::render de show[cite: 2].
    } // Cierra show().

    public function create() // Muestra el formulario para crear un nuevo evento[cite: 2].
    {
        Gate::authorize('create', Event::class); // Valida en EventPolicy@create que el usuario pueda crear eventos.

        return Inertia::render('Events/Create', [ // Renderiza resources/js/Pages/Events/Create.jsx[cite: 2].
            'categories' => Category::orderBy('name')->get(), // Envía todas las categorías para el selector del formulario[cite: 2].
        ]); // Cierra Inertia::render de create[cite: 2].
    } // Cierra create().

    public function store(Request $request) // Valida y guarda un nuevo evento en la base de datos.
    {
        Gate::authorize('create', Event::class); // Bloquea peticiones POST directas si el usuario no tiene permiso de creación.

        $validated = $request->validate([ // Valida todos los campos obligatorios y opcionales del evento.
            'title' => ['required', 'string', 'min:3', 'max:150'], // Título obligatorio de 3 a 150 caracteres.
            'description' => ['required', 'string', 'min:10', 'max:2000'], // Descripción obligatoria de 10 a 2000 caracteres.
            'category_id' => ['required', 'integer', 'exists:categories,id'], // Categoría obligatoria existente en categories.
            'date' => ['required', 'date'], // Fecha válida obligatoria.
            'time' => ['nullable', 'string', 'max:50'], // Hora opcional hasta 50 caracteres.
            'location' => ['required', 'string', 'min:3', 'max:150'], // Ubicación obligatoria de 3 a 150 caracteres.
            'price' => ['required', 'numeric', 'min:0', 'max:999999.99'], // Precio numérico obligatorio mayor o igual a 0.
            'price_note' => ['nullable', 'string', 'max:100'], // Nota de precio opcional hasta 100 caracteres.
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'], // Imagen obligatoria jpg/jpeg/png/webp hasta 2 MB.
        ]); // Cierra $request->validate() de store.

        if ($request->hasFile('image')) { // Verifica si llegó un archivo en el campo image.
            $path = $request->file('image')->store('events', 'public'); // Guarda el archivo en storage/app/public/events.
            $validated['image'] = '/storage/' . $path; // Guarda la ruta pública accesible desde el navegador.
        } // Cierra la subida de imagen.

        $validated['user_id'] = $request->user()->id; // Asocia el evento al ID del usuario autenticado que lo crea.

        Event::create($validated); // Inserta el nuevo evento en la tabla events.

        return redirect()->route('dashboard')->with('success', 'Partido publicado correctamente.'); // Redirige al dashboard con mensaje flash.
    } // Cierra store().

    public function edit(Event $event) // Muestra el formulario de edición para un evento existente[cite: 2].
    {
        Gate::authorize('update', $event); // Verifica en EventPolicy@update si el usuario es Admin o dueño del evento; si no, lanza 403.

        return Inertia::render('Events/Edit', [ // Renderiza resources/js/Pages/Events/Edit.jsx[cite: 2].
            'event' => $event, // Pasa los datos actuales del evento a editar[cite: 2].
            'categories' => Category::orderBy('name')->get(), // Pasa las categorías disponibles para el selector[cite: 2].
        ]); // Cierra Inertia::render de edit[cite: 2].
    } // Cierra edit().

    public function update(Request $request, Event $event) // Valida y actualiza un evento existente.
    {
        Gate::authorize('update', $event); // Garantiza en el servidor que solo un usuario autorizado pueda modificar el evento.

        $validated = $request->validate([ // Valida los campos editados permitiendo imagen opcional.
            'title' => ['required', 'string', 'min:3', 'max:150'], // Título obligatorio de 3 a 150 caracteres.
            'description' => ['required', 'string', 'min:10', 'max:2000'], // Descripción obligatoria de 10 a 2000 caracteres.
            'category_id' => ['required', 'integer', 'exists:categories,id'], // Categoría válida existente en categories.
            'date' => ['required', 'date'], // Fecha válida obligatoria.
            'time' => ['nullable', 'string', 'max:50'], // Hora opcional hasta 50 caracteres.
            'location' => ['required', 'string', 'min:3', 'max:150'], // Ubicación obligatoria de 3 a 150 caracteres.
            'price' => ['required', 'numeric', 'min:0', 'max:999999.99'], // Precio numérico obligatorio mayor o igual a 0.
            'price_note' => ['nullable', 'string', 'max:100'], // Nota de precio opcional hasta 100 caracteres.
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'], // Imagen opcional en edición, máx 2 MB.
        ]); // Cierra $request->validate() de update.

        if ($request->hasFile('image')) { // Verifica si se subió una imagen nueva para reemplazar la anterior.
            if ($event->image && str_starts_with($event->image, '/storage/')) { // Comprueba si había imagen previa en /storage/.
                $oldPath = str_replace('/storage/', '', $event->image); // Obtiene la ruta relativa dentro del disco public.
                Storage::disk('public')->delete($oldPath); // Elimina el archivo anterior para no dejar archivos huérfanos.
            } // Cierra borrado de imagen anterior.

            $path = $request->file('image')->store('events', 'public'); // Guarda la nueva imagen en storage/app/public/events.
            $validated['image'] = '/storage/' . $path; // Actualiza la ruta pública en los datos validados.
        } else { // Si no se envió imagen nueva...
            unset($validated['image']); // Quita 'image' de $validated para conservar la imagen actual del evento.
        } // Cierra condicional de imagen nueva.

        $event->update($validated); // Actualiza el registro en la base de datos.

        return redirect()->route('dashboard')->with('success', 'Partido actualizado correctamente.'); // Redirige al dashboard con mensaje flash.
    } // Cierra update().

    public function destroy(Request $request, Event $event) // Elimina un evento y su imagen local si existe.
    {
        Gate::authorize('delete', $event); // Verifica en EventPolicy@delete si el usuario puede eliminar este evento.

        if ($event->image && str_starts_with($event->image, '/storage/')) { // Revisa si el evento usa una imagen en /storage/.
            $oldPath = str_replace('/storage/', '', $event->image); // Convierte '/storage/...' en la ruta relativa del disco public.
            Storage::disk('public')->delete($oldPath); // Borra el archivo físico del disco public.
        } // Cierra borrado físico de la imagen.

        $event->delete(); // Elimina el registro del evento de la base de datos.

        return redirect()->route('dashboard')->with('success', 'Partido eliminado correctamente.'); // Redirige al dashboard con mensaje flash.
    } // Cierra destroy().
} // Cierra la clase EventController.