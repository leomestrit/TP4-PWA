<?php // Abre la etiqueta PHP del archivo del modelo `Event`.

namespace App\Models; // Define el namespace `App\Models` donde se ubica la clase.

use Illuminate\Database\Eloquent\Casts\Attribute; // Importa `Attribute` para definir accessors modernos en Laravel.
use Illuminate\Database\Eloquent\Model; // Importa la clase base `Model` de Eloquent ORM.
use Illuminate\Database\Eloquent\Relations\BelongsTo; // Importa el tipo `BelongsTo` para tipar relaciones inversas.
use Illuminate\Support\Facades\Storage; // Importa `Storage` para generar URLs del disco público.

class Event extends Model // Declara el modelo `Event` vinculado por convención a la tabla `events`.
{
    protected $fillable = [ // Define la lista blanca de atributos permitidos para asignación masiva.
        'user_id', // Permite asignar masivamente el ID del usuario creador/asociado.
        'category_id', // Permite asignar masivamente el ID de la categoría relacional.
        'title', // Permite asignar masivamente el título del evento o partido.
        'description', // Permite asignar masivamente la descripción del evento.
        'date', // Permite asignar masivamente la fecha del evento.
        'time', // Permite asignar masivamente el horario del evento.
        'location', // Permite asignar masivamente el lugar o cancha.
        'image', // Permite asignar masivamente la imagen del evento.
        'price', // Permite asignar masivamente el precio numérico del evento.
        'price_note', // Permite asignar masivamente la nota aclaratoria del precio.
    ]; // Cierra el arreglo `$fillable`.

    protected function image(): Attribute // Define el accessor del atributo `image` al leer `$event->image`.
    {
        return Attribute::make( // Construye el comportamiento de lectura (get) del atributo.
            get: function (?string $value): ?string { // Recibe el valor guardado en la columna `image` o `null`.
                if (!$value) { // Si el campo está vacío o es null.
                    return null; // Retorna `null` para que la vista maneje el fallback.
                }

                if (str_starts_with($value, 'http://') || str_starts_with($value, 'https://')) { // Si ya es una URL externa completa.
                    return $value; // La devuelve tal cual sin modificarla.
                }

                if (str_starts_with($value, '/storage/')) { // Si ya tiene el prefijo `/storage/`.
                    return $value; // La devuelve tal cual para evitar duplicar `/storage/`.
                }

                return Storage::disk('public')->url(ltrim($value, '/')); // Convierte una ruta relativa (ej. `events/foto.jpg`) en `/storage/events/foto.jpg`.
            } // Cierra la función anónima `get`.
        ); // Cierra `Attribute::make`.
    } // Cierra el método `image()`.

    public function user(): BelongsTo // Define la relación `user` (un evento pertenece a un usuario).
    {
        return $this->belongsTo(User::class); // Conecta `events.user_id` con `users.id`.
    } // Cierra el método `user()`.

    public function category(): BelongsTo // Define la relación `category` (un evento pertenece a una categoría).
    {
        return $this->belongsTo(Category::class); // Conecta `events.category_id` con `categories.id`.
    } // Cierra el método `category()`.
} // Cierra la clase `Event`.