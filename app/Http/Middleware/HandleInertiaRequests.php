<?php // Abre la etiqueta PHP del middleware de Inertia.

namespace App\Http\Middleware; // Define el namespace del middleware.

use Illuminate\Http\Request; // Importa Request para acceder al usuario autenticado y datos flash.
use Inertia\Middleware; // Importa la clase base Middleware de Inertia.

class HandleInertiaRequests extends Middleware // Declara la clase HandleInertiaRequests.
{
    protected $rootView = 'app'; // Define la plantilla Blade raíz de la aplicación.

    public function share(Request $request): array // Define las props globales compartidas con todas las vistas React.
    {
        $user = $request->user(); // Obtiene el usuario autenticado actual o null si es invitado.

        return [ // Retorna el arreglo de datos compartidos vía Inertia.
            ...parent::share($request), // Conserva las props base compartidas por Inertia.
            'auth' => [ // Agrupa la información de autenticación para el frontend.
                'user' => $user ? [ // Si hay sesión iniciada, construye el objeto de usuario serializado.
                    'id' => $user->id, // ID del usuario para comprobar propiedad en eventos (event.user_id === auth.user.id).
                    'name' => $user->name, // Nombre del usuario autenticado.
                    'email' => $user->email, // Correo electrónico del usuario autenticado.
                    'roles' => $user->roles()->pluck('name')->values(), // Obtiene los nombres de roles asignados en role_user (ej. ['admin'] u ['organizer']).
                    'permissions' => $user->roles() // Parte de los roles del usuario autenticado.
                        ->with('permissions:id,name') // Carga únicamente id y name de los permisos asociados a cada rol.
                        ->get() // Ejecuta la consulta de roles con sus permisos.
                        ->pluck('permissions') // Extrae las colecciones de permisos de cada rol.
                        ->flatten() // Aplana todas las colecciones en una única lista de permisos.
                        ->pluck('name') // Obtiene solo el nombre de cada permiso (ej. 'events.update.any', 'events.manage.own').
                        ->unique() // Elimina permisos repetidos si el usuario tuviera más de un rol.
                        ->values(), // Reindexa el arreglo limpiamente para serializar a JSON en React.
                ] : null, // Si no hay usuario autenticado, envía null.
            ], // Cierra 'auth'.
            'flash' => [ // Agrupa los mensajes flash de sesión.
                'success' => fn () => $request->session()->get('success'), // Comparte el mensaje flash 'success' cuando existe[cite: 3].
            ], // Cierra 'flash'.
        ]; // Cierra el retorno de share().
    } // Cierra share().
} // Cierra la clase HandleInertiaRequests.