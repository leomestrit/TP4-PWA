<?php // Abre la etiqueta PHP del archivo

namespace App\Http\Controllers\Auth; // Define el espacio de nombres según la carpeta del controlador

use App\Http\Controllers\Controller; // Importa la clase base de controladores de Laravel
use App\Models\Role; // Importa el modelo Role desde App\Models para evitar que lo busque en App\Http\Controllers\Auth[cite: 1].
use App\Models\User; // Importa el modelo Eloquent User para crear registros en la tabla users
use Illuminate\Http\Request; // Importa Request para acceder y validar los datos enviados por el usuario
use Illuminate\Support\Facades\Auth; // Importa la fachada Auth para iniciar sesión manualmente
use Illuminate\Support\Facades\Hash; // Importa Hash para encriptar la contraseña antes de guardarla
use Inertia\Inertia; // Importa Inertia para renderizar componentes React como vistas

class RegisterController extends Controller // Declara el controlador de registro heredando de Controller
{
    public function create() // Muestra el formulario de registro
    {
        return Inertia::render('Auth/Register'); // Renderiza resources/js/Pages/Auth/Register.jsx
    }

    public function store(Request $request) // Procesa el envío del formulario de registro
    {
        // Valida los campos obligatorios, formato de email, unicidad en users y confirmación de clave
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        // Crea el usuario en la base de datos encriptando la contraseña con Hash::make()
        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);

        $organizerRole = Role::where('name', 'organizer')->first(); // Busca el rol 'organizer' en la tabla roles.
        if ($organizerRole) { // Verifica que el rol exista en la base de datos.
            $user->roles()->syncWithoutDetaching([$organizerRole->id]); // Asigna el rol 'organizer' en la tabla pivote role_user.
        } // Cierra la condición.

        Auth::login($user); // Inicia sesión automáticamente con el usuario recién creado
        $request->session()->regenerate(); // Regenera el ID de sesión para prevenir fijación de sesión

        return redirect()->intended('/dashboard'); // Redirige al dashboard (o a la ruta previa solicitada)
    }
}