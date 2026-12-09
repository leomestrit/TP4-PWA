export function canEditEvent(user, event) { // Evalúa si el usuario puede editar un evento dado.
    if (!user || !event) return false; // Si no hay usuario o no hay evento, no muestra el botón.
    const permissions = user.permissions ?? []; // Obtiene el arreglo de permisos enviados por Inertia.
    if (permissions.includes('events.update.any')) return true; // Si tiene permiso global de edición (Administrador), retorna true.
    return permissions.includes('events.manage.own') && event.user_id === user.id; // Si gestiona propios, exige ser el dueño del evento.
} // Cierra canEditEvent.

export function canDeleteEvent(user, event) { // Evalúa si el usuario puede eliminar un evento dado.
    if (!user || !event) return false; // Si no hay usuario o no hay evento, no muestra el botón.
    const permissions = user.permissions ?? []; // Obtiene el arreglo de permisos enviados por Inertia.
    if (permissions.includes('events.delete.any')) return true; // Si tiene permiso global de borrado (Administrador), retorna true.
    return permissions.includes('events.manage.own') && event.user_id === user.id; // Si gestiona propios, exige ser el dueño del evento.
} // Cierra canDeleteEvent.