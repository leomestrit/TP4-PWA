<?php

// Definimos el namespace correspondiente a los controladores de la aplicación.
namespace App\Http\Controllers;

// Importamos el modelo Event para interactuar con la tabla 'events'.
use App\Models\Event;
// Importamos el modelo Category para poblar los selectores de categorías.
use App\Models\Category;
// Importamos Request para capturar y validar los datos enviados desde los formularios React.
use Illuminate\Http\Request;
// Importamos Storage para guardar y eliminar archivos físicos en el disco 'public'.
use Illuminate\Support\Facades\Storage;
// Importamos Inertia para renderizar las vistas de React con sus respectivas props.
use Inertia\Inertia;

// Declaramos el controlador que gestionará tanto las vistas públicas como el CRUD privado de eventos.
class EventController extends Controller
{
    // Método público para listar los partidos en la portada con paginación y filtros desde el servidor.
    public function index(Request $request)
    {
        // Iniciamos la consulta cargando las relaciones 'category' y 'user' para evitar el problema N+1.
        $query = Event::with(['category', 'user'])
            // Ordenamos primero por fecha del partido de forma ascendente.
            ->orderBy('date', 'asc');

        // Verificamos si llegó un parámetro 'search' no vacío en la URL (?search=...).
        if ($request->filled('search')) {
            // Guardamos el término de búsqueda en una variable local.
            $search = $request->input('search');
            // Agrupamos condiciones WHERE para buscar coincidencia parcial en título o ubicación.
            $query->where(function ($q) use ($search) {
                // Buscamos coincidencias en la columna 'title'.
                $q->where('title', 'like', "%{$search}%")
                  // O buscamos coincidencias en la columna 'location'.
                  ->orWhere('location', 'like', "%{$search}%");
            });
        }

        // Verificamos si llegó un parámetro 'category' distinto de 'Todos' y no vacío.
        if ($request->filled('category') && $request->input('category') !== 'Todos') {
            // Filtramos los eventos por el ID o nombre de la categoría seleccionada.
            $categoryFilter = $request->input('category');
            // Aplicamos el filtro buscando por category_id numérico o por el nombre en la relación.
            $query->where(function ($q) use ($categoryFilter) {
                // Si el filtro es numérico, comparamos directamente contra la clave foránea category_id.
                if (is_numeric($categoryFilter)) {
                    $q->where('category_id', $categoryFilter);
                } else {
                    // Si es texto (ej. 'LIFUNE A'), filtramos mediante la relación Eloquent 'category'.
                    $q->whereHas('category', function ($catQuery) use ($categoryFilter) {
                        $catQuery->where('name', $categoryFilter);
                    });
                }
            });
        }

        // Ejecutamos la paginación de 6 eventos por página y mantenemos los query params en los enlaces.
        $events = $query->paginate(6)->withQueryString();

        // Renderizamos resources/js/Pages/Events/Index.jsx enviando eventos, categorías y filtros activos.
        return Inertia::render('Events/Index', [
            // Pasamos el objeto paginador completo (en React los items estarán en events.data).
            'events' => $events,
            // Pasamos el listado de categorías desde la base de datos para reemplazar el array estático.
            'categories' => Category::orderBy('name')->get(),
            // Devolvemos los filtros actuales para mantener sincronizados los inputs en React.
            'filters' => $request->only(['search', 'category']),
        ]);
    }

    // Método público para mostrar el detalle completo de un partido específico (/eventos/{event}).
    public function show(Event $event)
    {
        // Cargamos las relaciones 'category' y 'user' sobre la instancia resuelta por Route Model Binding.
        $event->load(['category', 'user']);

        // Renderizamos resources/js/Pages/Events/Show.jsx con los datos del evento.
        return Inertia::render('Events/Show', [
            // Enviamos el objeto del partido con su categoría y organizador cargados.
            'event' => $event,
        ]);
    }

    // Método privado para mostrar el formulario de creación de un nuevo partido (/eventos/crear).
    public function create()
    {
        // Renderizamos resources/js/Pages/Events/Create.jsx pasando las categorías para el <select>.
        return Inertia::render('Events/Create', [
            // Obtenemos todas las categorías ordenadas por nombre.
            'categories' => Category::orderBy('name')->get(),
        ]);
    }

    // Método privado para validar y guardar un nuevo partido en la base de datos (POST /eventos).
    public function store(Request $request)
    {
        // Ejecutamos las reglas de validación estrictas exigidas por la Consigna 3.
        $validated = $request->validate([
            // Título obligatorio, texto, entre 3 y 150 caracteres.
            'title' => ['required', 'string', 'min:3', 'max:150'],
            // Descripción obligatoria, texto, mínimo 10 caracteres.
            'description' => ['required', 'string', 'min:10', 'max:2000'],
            // Categoría obligatoria y debe existir como 'id' válido en la tabla 'categories'.
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            // Fecha obligatoria y con formato de fecha válido.
            'date' => ['required', 'date'],
            // Hora opcional, texto de hasta 50 caracteres (ej. '16:00 hs').
            'time' => ['nullable', 'string', 'max:50'],
            // Ubicación/cancha obligatoria, texto de hasta 150 caracteres.
            'location' => ['required', 'string', 'min:3', 'max:150'],
            // Precio obligatorio, numérico y mayor o igual a 0 (0 = entrada libre/gratuita).
            'price' => ['required', 'numeric', 'min:0', 'max:999999.99'],
            // Nota opcional sobre el valor de la entrada (ej. 'Bono contribución').
            'price_note' => ['nullable', 'string', 'max:100'],
            // Imagen opcional/obligatoria según tu flujo: archivo de imagen válido, formatos permitidos y máx 2MB (2048 KB).
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ], [
            // Mensajes personalizados en español para mejorar la experiencia en React.
            'title.required' => 'El título del partido o evento es obligatorio.',
            'description.required' => 'La descripción es obligatoria.',
            'category_id.required' => 'Debés seleccionar una categoría o torneo.',
            'category_id.exists' => 'La categoría seleccionada no es válida.',
            'date.required' => 'La fecha del evento es obligatoria.',
            'location.required' => 'La cancha o ubicación es obligatoria.',
            'price.required' => 'El precio de la entrada es obligatorio (ingresá 0 si es gratis).',
            'price.min' => 'El precio no puede ser negativo.',
            'image.required' => 'Debés subir una imagen representativa del partido.',
            'image.image' => 'El archivo seleccionado debe ser una imagen.',
            'image.mimes' => 'La imagen debe ser formato JPG, JPEG, PNG o WEBP.',
            'image.max' => 'La imagen no puede superar los 2 MB.',
        ]);

        // Verificamos si la petición incluye un archivo en el campo 'image'.
        if ($request->hasFile('image')) {
            // Guardamos la imagen en 'storage/app/public/events' y obtenemos su ruta relativa.
            $path = $request->file('image')->store('events', 'public');
            // Guardamos la ruta pública '/storage/events/...' en el array de datos validados.
            $validated['image'] = '/storage/' . $path;
        }

        // Asignamos automáticamente el ID del usuario autenticado como creador del evento.
        $validated['user_id'] = $request->user()->id;

        // Creamos el registro en la tabla 'events' mediante asignación masiva.
        Event::create($validated);

        // Redirigimos al dashboard con un mensaje flash de éxito.
        return redirect()->route('dashboard')->with('success', 'Partido publicado correctamente.');
    }

    // Método privado para mostrar el formulario de edición de un partido existente (/eventos/{event}/editar).
    public function edit(Request $request, Event $event)
    {
        // Verificamos que el usuario sea el dueño del evento o tenga rol 'admin'.
        if ($event->user_id !== $request->user()->id && ($request->user()->role ?? 'organizer') !== 'admin') {
            // Si no tiene permiso, abortamos con error HTTP 403 (Prohibido).
            abort(403, 'No tenés permiso para editar este evento.');
        }

        // Renderizamos resources/js/Pages/Events/Edit.jsx pasando el evento a editar y las categorías.
        return Inertia::render('Events/Edit', [
            // Enviamos los datos actuales del evento.
            'event' => $event,
            // Enviamos el listado de categorías disponibles.
            'categories' => Category::orderBy('name')->get(),
        ]);
    }

    // Método privado para validar y actualizar un partido existente en la base de datos.
    public function update(Request $request, Event $event)
    {
        // Verificamos autorización: solo el creador del evento o un administrador puede modificarlo.
        if ($event->user_id !== $request->user()->id && ($request->user()->role ?? 'organizer') !== 'admin') {
            // Si no está autorizado, devolvemos respuesta HTTP 403.
            abort(403, 'No tenés permiso para actualizar este evento.');
        }

        // Validamos los campos recibidos (aquí 'image' es nullable porque puede conservar la foto anterior).
        $validated = $request->validate([
            // Título obligatorio entre 3 y 150 caracteres.
            'title' => ['required', 'string', 'min:3', 'max:150'],
            // Descripción obligatoria entre 10 y 2000 caracteres.
            'description' => ['required', 'string', 'min:10', 'max:2000'],
            // Categoría obligatoria existente en la tabla 'categories'.
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            // Fecha obligatoria válida.
            'date' => ['required', 'date'],
            // Hora opcional.
            'time' => ['nullable', 'string', 'max:50'],
            // Ubicación obligatoria.
            'location' => ['required', 'string', 'min:3', 'max:150'],
            // Precio obligatorio mayor o igual a 0.
            'price' => ['required', 'numeric', 'min:0', 'max:999999.99'],
            // Nota de precio opcional.
            'price_note' => ['nullable', 'string', 'max:100'],
            // Imagen opcional al editar; si se sube una nueva, debe cumplir formato y peso máximo de 2MB.
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ], [
            // Mensajes de error claros en español.
            'title.required' => 'El título del partido es obligatorio.',
            'description.required' => 'La descripción es obligatoria.',
            'category_id.required' => 'Debés seleccionar una categoría.',
            'date.required' => 'La fecha es obligatoria.',
            'location.required' => 'La ubicación es obligatoria.',
            'price.required' => 'El precio es obligatorio.',
            'image.image' => 'El archivo debe ser una imagen válida.',
            'image.mimes' => 'Formatos permitidos: JPG, JPEG, PNG o WEBP.',
            'image.max' => 'La imagen no debe superar los 2 MB.',
        ]);

        // Comprobamos si el usuario subió una nueva imagen para reemplazar la actual.
        if ($request->hasFile('image')) {
            // Si el evento tenía una imagen guardada en '/storage/...', eliminamos el archivo anterior del disco.
            if ($event->image && str_starts_with($event->image, '/storage/')) {
                // Convertimos '/storage/events/foto.jpg' en 'events/foto.jpg' para borrarlo con Storage.
                $oldPath = str_replace('/storage/', '', $event->image);
                // Eliminamos el archivo viejo si existe en el disco 'public'.
                Storage::disk('public')->delete($oldPath);
            }

            // Guardamos la nueva imagen en 'storage/app/public/events'.
            $path = $request->file('image')->store('events', 'public');
            // Actualizamos la ruta en el array de datos validados.
            $validated['image'] = '/storage/' . $path;
        } else {
            // Si no se subió archivo nuevo, quitamos 'image' de $validated para no pisar la URL actual con null.
            unset($validated['image']);
        }

        // Actualizamos el registro del evento en MySQL con los datos validados.
        $event->update($validated);

        // Redirigimos al dashboard con notificación de actualización exitosa.
        return redirect()->route('dashboard')->with('success', 'Partido actualizado correctamente.');
    }

    // Método privado para eliminar un partido de la base de datos (DELETE /eventos/{event}).
    public function destroy(Request $request, Event $event)
    {
        // Verificamos que el usuario sea propietario del evento o administrador.
        if ($event->user_id !== $request->user()->id && ($request->user()->role ?? 'organizer') !== 'admin') {
            // Bloqueamos la eliminación si no tiene permisos.
            abort(403, 'No tenés permiso para eliminar este evento.');
        }

        // Si el evento tiene una imagen subida localmente en '/storage/', la borramos del servidor.
        if ($event->image && str_starts_with($event->image, '/storage/')) {
            // Obtenemos la ruta relativa dentro del disco 'public'.
            $oldPath = str_replace('/storage/', '', $event->image);
            // Borramos el archivo físico para no dejar archivos huérfanos.
            Storage::disk('public')->delete($oldPath);
        }

        // Eliminamos el registro de la tabla 'events'.
        $event->delete();

        // Redirigimos de vuelta al dashboard con un mensaje flash de confirmación.
        return redirect()->route('dashboard')->with('success', 'Partido eliminado correctamente.');
    }
}