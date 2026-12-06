<?php

// Define el espacio de nombres donde residen los controladores HTTP de Laravel
namespace App\Http\Controllers;

// Importa el modelo Event para interactuar con la tabla de eventos/partidos
use App\Models\Event;
// Importa Request para acceder a los datos y archivos enviados por el usuario
use Illuminate\Http\Request;
// Importa la fachada Storage para guardar y borrar archivos en el disco configurado
use Illuminate\Support\Facades\Storage;

// Declara la clase EventController extendiendo el controlador base
class EventController extends Controller
{
    // Método encargado de validar y guardar un nuevo evento con su imagen
    public function store(Request $request)
    {
        // Valida los campos recibidos, exigiendo imagen jpg, jpeg, png o webp de hasta 2 MB (2048 KB)
        $validated = $request->validate([
            // Exige un título obligatorio de tipo texto con longitud entre 3 y 150 caracteres
            'title' => ['required', 'string', 'min:3', 'max:150'],
            // Exige una descripción obligatoria de tipo texto con longitud entre 10 y 2000 caracteres
            'description' => ['required', 'string', 'min:10', 'max:2000'],
            // Exige category_id entero obligatorio que exista en la columna id de categories
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            // Exige una fecha válida obligatoria
            'date' => ['required', 'date'],
            // Permite hora opcional en texto de hasta 50 caracteres
            'time' => ['nullable', 'string', 'max:50'],
            // Exige ubicación obligatoria de tipo texto entre 3 y 150 caracteres
            'location' => ['required', 'string', 'min:3', 'max:150'],
            // Exige precio numérico obligatorio mayor o igual a 0
            'price' => ['required', 'numeric', 'min:0', 'max:999999.99'],
            // Permite nota de precio opcional de hasta 100 caracteres
            'price_note' => ['nullable', 'string', 'max:100'],
            // Exige archivo de imagen válido en formatos jpg, jpeg, png o webp de máximo 2048 KB
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ]);

        // Verifica si la petición contiene un archivo subido en el campo 'image'
        if ($request->hasFile('image')) {
            // Guarda el archivo en storage/app/public/events y devuelve la ruta relativa (ej. events/abc.webp)
            $path = $request->file('image')->store('events', 'public');
            // Construye la ruta accesible desde el navegador anteponiendo '/storage/'
            $validated['image'] = '/storage/' . $path;
        }

        // Asigna el ID del usuario autenticado como autor del evento
        $validated['user_id'] = $request->user()->id;

        // Inserta el nuevo registro en la base de datos usando los datos validados
        Event::create($validated);

        // Redirige al dashboard con un mensaje flash de confirmación
        return redirect()->route('dashboard')->with('success', 'Partido publicado correctamente.');
    }

    // Método encargado de actualizar un evento y reemplazar su imagen si se sube una nueva
    public function update(Request $request, Event $event)
    {
        // Valida los datos de edición permitiendo que 'image' sea opcional (nullable)
        $validated = $request->validate([
            // Exige título obligatorio entre 3 y 150 caracteres
            'title' => ['required', 'string', 'min:3', 'max:150'],
            // Exige descripción obligatoria entre 10 y 2000 caracteres
            'description' => ['required', 'string', 'min:10', 'max:2000'],
            // Exige category_id válido existente en categories
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            // Exige fecha válida obligatoria
            'date' => ['required', 'date'],
            // Permite hora opcional
            'time' => ['nullable', 'string', 'max:50'],
            // Exige ubicación obligatoria
            'location' => ['required', 'string', 'min:3', 'max:150'],
            // Exige precio numérico mayor o igual a 0
            'price' => ['required', 'numeric', 'min:0', 'max:999999.99'],
            // Permite nota de precio opcional
            'price_note' => ['nullable', 'string', 'max:100'],
            // Permite omitir la imagen al editar; si se envía, valida tipo, formato y peso máximo
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ]);

        // Comprueba si el usuario adjuntó un archivo nuevo en el campo 'image'
        if ($request->hasFile('image')) {
            // Revisa si ya existía una imagen local guardada en '/storage/'
            if ($event->image && str_starts_with($event->image, '/storage/')) {
                // Quita el prefijo '/storage/' para obtener la ruta relativa dentro del disco 'public'
                $oldPath = str_replace('/storage/', '', $event->image);
                // Elimina el archivo anterior del disco 'public' para no acumular archivos sin uso
                Storage::disk('public')->delete($oldPath);
            }

            // Guarda el nuevo archivo dentro de storage/app/public/events
            $path = $request->file('image')->store('events', 'public');
            // Actualiza el campo 'image' con la nueva URL pública
            $validated['image'] = '/storage/' . $path;
        } else {
            // Elimina 'image' de $validated si no se subió archivo nuevo para conservar la imagen actual
            unset($validated['image']);
        }

        // Actualiza el registro existente en la base de datos
        $event->update($validated);

        // Redirige al dashboard con mensaje de éxito
        return redirect()->route('dashboard')->with('success', 'Partido actualizado correctamente.');
    }

    // Método encargado de eliminar un evento y borrar su imagen física si estaba almacenada en local
    public function destroy(Request $request, Event $event)
    {
        // Verifica si el evento tiene una imagen almacenada localmente bajo '/storage/'
        if ($event->image && str_starts_with($event->image, '/storage/')) {
            // Convierte la ruta pública '/storage/events/...' en la ruta relativa 'events/...'
            $oldPath = str_replace('/storage/', '', $event->image);
            // Borra el archivo físico del disco 'public'
            Storage::disk('public')->delete($oldPath);
        }

        // Elimina el registro del evento de la base de datos
        $event->delete();

        // Redirige al dashboard con mensaje de confirmación
        return redirect()->route('dashboard')->with('success', 'Partido eliminado correctamente.');
    }
}