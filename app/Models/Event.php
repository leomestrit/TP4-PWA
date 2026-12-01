<?php // Abre la etiqueta PHP del archivo del modelo `Event`.

namespace App\Models; // Define el namespace `App\Models` donde se ubica la clase.

use Illuminate\Database\Eloquent\Model; // Importa la clase base `Model` de Eloquent ORM.
use Illuminate\Database\Eloquent\Relations\BelongsTo; // Importa el tipo `BelongsTo` para tipar relaciones inversas.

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

    public function user(): BelongsTo // Define la relación `user` (un evento pertenece a un usuario).
    {
        return $this->belongsTo(User::class); // Conecta `events.user_id` con `users.id`.
    } // Cierra el método `user()`.

    public function category(): BelongsTo // Define la relación `category` (un evento pertenece a una categoría).
    {
        return $this->belongsTo(Category::class); // Conecta `events.category_id` con `categories.id`.
    } // Cierra el método `category()`.
} // Cierra la clase `Event`.