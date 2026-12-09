<?php // Abre la etiqueta PHP del modelo `User`.

namespace App\Models; // Define el namespace `App\Models`.

use Illuminate\Database\Eloquent\Factories\HasFactory; // Importa el trait `HasFactory` para factories de pruebas/seeders.
use Illuminate\Database\Eloquent\Relations\BelongsToMany; // Importa `BelongsToMany` para la relación `roles()`.
use Illuminate\Database\Eloquent\Relations\HasMany; // Importa `HasMany` para la relación `events()`.
use Illuminate\Foundation\Auth\User as Authenticatable; // Importa la clase base autenticable de Laravel.
use Illuminate\Notifications\Notifiable; // Importa `Notifiable` para notificaciones del usuario.

class User extends Authenticatable // Declara el modelo `User` vinculado a la tabla `users`.
{
    use HasFactory, Notifiable; // Habilita factories y notificaciones en el modelo `User`.

    protected $fillable = [ // Campos permitidos para asignación masiva al crear/actualizar usuarios.
        'name', // Nombre del usuario.
        'email', // Correo electrónico del usuario.
        'password', // Contraseña hasheada del usuario.
    ]; // Cierra `$fillable`.

    protected $hidden = [ // Campos ocultos al serializar el modelo a array o JSON.
        'password', // Oculta el hash de contraseña por seguridad.
        'remember_token', // Oculta el token de sesión persistente.
    ]; // Cierra `$hidden`.

    protected function casts(): array // Define los casts de atributos del modelo.
    {
        return [ // Retorna el arreglo de conversiones de tipo.
            'email_verified_at' => 'datetime', // Convierte `email_verified_at` a instancia `Carbon`.
            'password' => 'hashed', // Hashea automáticamente la contraseña al asignarla.
        ]; // Cierra el arreglo de casts.
    } // Cierra `casts()`.

    public function events(): HasMany // Define que un usuario puede tener muchos eventos creados[cite: 1].
    {
        return $this->hasMany(Event::class); // Vincula `users.id` con `events.user_id`[cite: 1].
    } // Cierra `events()`.

    public function roles(): BelongsToMany // Define la relación muchos-a-muchos entre `User` y `Role`.
    {
        return $this->belongsToMany(Role::class)->withTimestamps(); // Vincula `users` y `roles` a través de `role_user`.
    } // Cierra `roles()`.

    public function hasRole(string $roleName): bool // Verifica si el usuario posee un rol dado por su `name`.
    {
        return $this->roles()->where('name', $roleName)->exists(); // Consulta en BD si existe el rol asignado al usuario.
    } // Cierra `hasRole()`.

    public function isAdmin(): bool // Atajo legible para comprobar si el usuario tiene rol `admin`.
    {
        return $this->hasRole('admin'); // Devuelve `true` si el usuario tiene el rol `admin`.
    } // Cierra `isAdmin()`.

    public function hasPermission(string $permissionName): bool // Verifica si alguno de los roles del usuario tiene el permiso indicado.
    {
        return $this->roles() // Parte de los roles asignados al usuario autenticado.
            ->whereHas('permissions', function ($query) use ($permissionName) { // Filtra roles que tengan el permiso solicitado.
                $query->where('name', $permissionName); // Compara el nombre exacto del permiso en `permissions`.
            }) // Cierra el filtro `whereHas`.
            ->exists(); // Retorna `true` si existe al menos un rol con ese permiso, o `false` en caso contrario.
    } // Cierra `hasPermission()`.
} // Cierra la clase `User`.