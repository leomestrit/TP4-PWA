<?php // Abre la etiqueta PHP del archivo del modelo `Permission`.

namespace App\Models; // Define el namespace `App\Models`.

use Illuminate\Database\Eloquent\Model; // Importa la clase base `Model` de Eloquent.
use Illuminate\Database\Eloquent\Relations\BelongsToMany; // Importa `BelongsToMany` para relaciones N:M.

class Permission extends Model // Declara el modelo `Permission` asociado a la tabla `permissions`.
{
    protected $fillable = [ // Define los campos asignables en masa para `Permission`.
        'name', // Permite asignar el nombre único del permiso (ej. `events.delete.any`).
        'label', // Permite asignar la etiqueta descriptiva del permiso.
    ]; // Cierra el arreglo `$fillable`.

    public function roles(): BelongsToMany // Define la relación muchos-a-muchos entre `Permission` y `Role`.
    {
        return $this->belongsToMany(Role::class)->withTimestamps(); // Vincula `permissions` y `roles` mediante `permission_role`.
    } // Cierra el método `roles()`.
} // Cierra la clase `Permission`.