<?php

// Importamos la fachada Route para definir las URLs de la aplicación.
use Illuminate\Support\Facades\Route;
// Importamos el controlador de eventos públicos y CRUD.
use App\Http\Controllers\EventController;
// Importamos el controlador del panel de administración.
use App\Http\Controllers\DashboardController;
// Importamos los controladores manuales de autenticación de la Consigna 1.
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterController;

// ==================== RUTAS PÚBLICAS ====================

// Ruta raíz que carga el listado principal paginado de partidos.
Route::get('/', [EventController::class, 'index'])->name('home');
// Alias /events hacia el mismo listado principal para compatibilidad con el TP anterior.
Route::get('/events', [EventController::class, 'index'])->name('events.index');

// Rutas de autenticación disponibles solo para visitantes no logueados (middleware 'guest').
Route::middleware('guest')->group(function () {
    // Muestra el formulario de inicio de sesión.
    Route::get('/login', [LoginController::class, 'create'])->name('login');
    // Procesa el envío del formulario de inicio de sesión.
    Route::post('/login', [LoginController::class, 'store']);
    // Muestra el formulario de registro de usuario.
    Route::get('/register', [RegisterController::class, 'create'])->name('register');
    // Procesa el alta de un nuevo usuario.
    Route::post('/register', [RegisterController::class, 'store']);
});

// ==================== RUTAS PROTEGIDAS (REQUIEREN LOGIN) ====================

// Grupo de rutas protegidas por el middleware 'auth' de Laravel.
Route::middleware('auth')->group(function () {
    // Ruta para cerrar la sesión del usuario autenticado.
    Route::post('/logout', [LoginController::class, 'destroy'])->name('logout');

    // Ruta del panel privado de gestión de eventos.
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Muestra el formulario para crear un nuevo partido (va antes de /eventos/{event}).
    Route::get('/eventos/crear', [EventController::class, 'create'])->name('events.create');
    // Guarda el nuevo partido en la base de datos.
    Route::post('/eventos', [EventController::class, 'store'])->name('events.store');
    // Muestra el formulario de edición para un partido existente.
    Route::get('/eventos/{event}/editar', [EventController::class, 'edit'])->name('events.edit');
    // Actualiza el partido en la base de datos (usamos POST/PUT; en Inertia con archivos usaremos POST + _method: PUT).
    Route::put('/eventos/{event}', [EventController::class, 'update'])->name('events.update');
    // Elimina un partido existente.
    Route::delete('/eventos/{event}', [EventController::class, 'destroy'])->name('events.destroy');
});

// ==================== RUTA PÚBLICA DE DETALLE ====================

// Muestra el detalle de un partido individual (se coloca al final para no capturar '/eventos/crear').
Route::get('/eventos/{event}', [EventController::class, 'show'])->name('events.show');