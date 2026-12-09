<?php // Abre la etiqueta PHP del archivo de la policy.

namespace App\Policies; // Define el namespace App\Policies para el descubrimiento automático de policies en Laravel.

use App\Models\Event; // Importa el modelo Event sobre el que se evalúa la autorización.
use App\Models\User; // Importa el modelo User del usuario autenticado.

class EventPolicy // Declara la clase EventPolicy que centraliza las reglas de acceso a eventos.
{
    public function viewAny(User $user): bool // Determina si el usuario puede acceder al panel/listado de gestión.
    {
        return $user->hasPermission('events.view.any') || $user->hasPermission('events.manage.own'); // Permite acceso si es Admin (global) u Organizador (propios).
    } // Cierra viewAny().

    public function view(User $user, Event $event): bool // Determina si el usuario puede visualizar un evento puntual en gestión.
    {
        if ($user->hasPermission('events.view.any')) { // Verifica si el usuario posee permiso global de visualización (Administrador).
            return true; // Permite ver cualquier evento.
        } // Cierra validación de permiso global de lectura.

        return $user->hasPermission('events.manage.own') && $event->user_id === $user->id; // Si es Organizador, solo permite si el evento le pertenece.
    } // Cierra view().

    public function create(User $user): bool // Determina si el usuario autenticado puede crear nuevos eventos.
    {
        return $user->hasPermission('events.manage.own') || $user->hasPermission('events.view.any'); // Habilita crear eventos a Organizador y Administrador.
    } // Cierra create().

    public function update(User $user, Event $event): bool // Determina si el usuario puede editar un evento específico.
    {
        if ($user->hasPermission('events.update.any')) { // Consulta en BD si el usuario tiene permiso global para editar cualquier evento.
            return true; // El Administrador puede editar cualquier evento.
        } // Cierra validación global de edición.

        return $user->hasPermission('events.manage.own') && $event->user_id === $user->id; // El Organizador solo puede editar sus propios eventos.
    } // Cierra update().

    public function delete(User $user, Event $event): bool // Determina si el usuario puede eliminar un evento específico.
    {
        if ($user->hasPermission('events.delete.any')) { // Consulta en BD si el usuario tiene permiso global para eliminar cualquier evento.
            return true; // El Administrador puede eliminar cualquier evento.
        } // Cierra validación global de eliminación.

        return $user->hasPermission('events.manage.own') && $event->user_id === $user->id; // El Organizador solo puede eliminar sus propios eventos.
    } // Cierra delete().
} // Cierra la clase EventPolicy.