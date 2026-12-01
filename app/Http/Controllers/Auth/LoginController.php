<?php // Abre la etiqueta PHP del archivo

namespace App\Http\Controllers\Auth; // Define el espacio de nombres del controlador de login

use App\Http\Controllers\Controller; // Importa la clase base Controller
use Illuminate\Http\Request; // Importa Request para leer credenciales y manejar la sesión
use Illuminate\Support\Facades\Auth; // Importa la fachada Auth para autenticar y cerrar sesión
use Inertia\Inertia; // Importa Inertia para renderizar la vista React de login

class LoginController extends Controller // Declara el controlador de inicio y cierre de sesión
{
    public function create() // Muestra el formulario de inicio de sesión
    {
        return Inertia::render('Auth/Login'); // Renderiza resources/js/Pages/Auth/Login.jsx
    }

    public function store(Request $request) // Valida e intenta autenticar al usuario
    {
        // Valida que lleguen un email válido y una contraseña no vacía
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        // Intenta autenticar contra MySQL usando email y password (más "recordarme" si marcó el check)
        if (Auth::attempt($credentials, $request->boolean('remember'))) {
            $request->session()->regenerate(); // Regenera el identificador de sesión tras un login exitoso

            return redirect()->intended('/dashboard'); // Envía al usuario al panel privado
        }

        // Si falla la autenticación, vuelve atrás con mensaje de error y conserva el email ingresado
        return back()->withErrors([
            'email' => 'Las credenciales ingresadas no son válidas.',
        ])->onlyInput('email');
    }

    public function destroy(Request $request) // Cierra la sesión actual de forma segura
    {
        Auth::logout(); // Cierra la sesión autenticada en Laravel

        $request->session()->invalidate(); // Invalida todos los datos de la sesión actual
        $request->session()->regenerateToken(); // Regenera el token CSRF para proteger contra CSRF

        return redirect('/'); // Redirige a la página de inicio pública
    }
}