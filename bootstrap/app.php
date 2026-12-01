<?php // Abre la etiqueta PHP del archivo de configuración de aplicación

use App\Http\Middleware\HandleInertiaRequests; // Importa el middleware que comparte datos globales (como auth.user) con Inertia[cite: 2, 3]
use Illuminate\Foundation\Application; // Importa la clase principal de aplicación de Laravel[cite: 3]
use Illuminate\Foundation\Configuration\Exceptions; // Importa la configuración del manejador de excepciones[cite: 3]
use Illuminate\Foundation\Configuration\Middleware; // Importa la configuración global de middlewares[cite: 3]

return Application::configure(basePath: dirname(__DIR__)) // Crea y configura la instancia de Laravel apuntando a la raíz del proyecto[cite: 3]
    ->withRouting( // Configura los archivos de rutas de la aplicación[cite: 3]
        web: __DIR__.'/../routes/web.php', // Ruta al archivo de rutas web principal[cite: 3]
        commands: __DIR__.'/../routes/console.php', // Ruta a los comandos de consola Artisan[cite: 3]
        health: '/up', // Endpoint de verificación de estado de salud de la app[cite: 3]
    )
    ->withMiddleware(function (Middleware $middleware): void { // Configura los middlewares globales y de grupos[cite: 3]
        $middleware->web(append: [ // Agrega middlewares al final del grupo "web"[cite: 2, 3]
            HandleInertiaRequests::class, // Registra HandleInertiaRequests para que comparta props en cada petición web[cite: 2, 3]
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void { // Permite personalizar el manejo de excepciones de Laravel[cite: 3]
        //
    })->create(); // Construye y devuelve la aplicación lista para ejecutarse[cite: 3]