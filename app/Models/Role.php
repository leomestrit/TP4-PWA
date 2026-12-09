<?php // Abre la etiqueta PHP del archivo del modelo `Role`.

namespace App\Models; // Define el namespace `App\Models` donde residen los modelos de Eloquent.

use Illuminate\Database\Eloquent\Model; // Importa la clase base `Model` de Eloquent.
use Illuminate\Database\Eloquent\Relations\BelongsToMany; // Importa `BelongsToMany` para tipar relaciones N:M.

class Role extends Model // Declara el modelo `Role` asociado por convención a la tabla `roles`.
{
    protected $fillable = [ // Lista blanca de columnas permitidas para asignación masiva.
        'name', // Permite asignar el identificador único del rol (ej. `admin`, `organizer`).
        'label', // Permite asignar el nombre visible del rol (ej. `Administrador`, `Organizador`).
    ]; // Cierra el arreglo `$fillable`.

    public function users(): BelongsToMany // Define la relación muchos-a-muchos entre `Role` y `User`.
    {
        return $this->belongsToMany(User::class)->withTimestamps(); // Vincula `roles` y `users` vía `role_user` y mantiene timestamps.
    } // Cierra el método `users()`.

    public function permissions(): BelongsToMany // Define la relación muchos-a-muchos entre `Role` y `Permission`.
    {
        return $this->belongsToMany(Permission::class)->withTimestamps(); // Vincula `roles` y `permissions` vía `permission_role` y mantiene timestamps.
    } // Cierra el método `permissions()`.
} // Cierra la clase `Role`.