<?php // Abre la etiqueta PHP del archivo de rutas web

use App\Http\Controllers\Auth\LoginController; // Importa LoginController
use App\Http\Controllers\Auth\RegisterController; // Importa RegisterController
use App\Http\Controllers\EventController; // Importa EventController para los eventos
use Illuminate\Support\Facades\Route; // Importa Route para definir endpoints HTTP
use Inertia\Inertia; // Importa Inertia para renderizar vistas directas si hace falta

// --- Rutas públicas (accesibles sin iniciar sesión) ---
Route::get('/', [EventController::class, 'index'])->name('home'); // Página principal con eventos
Route::get('/events', [EventController::class, 'index'])->name('events.index'); // Listado de eventos
Route::get('/eventos/{id}', [EventController::class, 'show'])->name('events.show'); // Detalle de un evento

// --- Rutas de autenticación solo para usuarios no logueados (guest) ---
Route::middleware('guest')->group(function () { // Agrupa rutas accesibles solo como invitado
    Route::get('/login', [LoginController::class, 'create'])->name('login'); // Muestra formulario de login
    Route::post('/login', [LoginController::class, 'store'])->name('login.store'); // Procesa el login

    Route::get('/register', [RegisterController::class, 'create'])->name('register'); // Muestra formulario de registro
    Route::post('/register', [RegisterController::class, 'store'])->name('register.store'); // Procesa el registro
});

// --- Rutas privadas protegidas con middleware auth ---
Route::middleware('auth')->group(function () { // Exige sesión activa para entrar a estas rutas
    Route::post('/logout', [LoginController::class, 'destroy'])->name('logout'); // Cierra la sesión

    Route::get('/dashboard', function () { // Ruta privada del panel de control
        return Inertia::render('Dashboard'); // Renderiza resources/js/Pages/Dashboard.jsx
    })->name('dashboard');

    Route::get('/eventos/crear', [EventController::class, 'create'])->name('events.create'); // Formulario crear evento
    Route::post('/eventos', [EventController::class, 'store'])->name('events.store'); // Guarda nuevo evento
    Route::get('/eventos/{id}/editar', [EventController::class, 'edit'])->name('events.edit'); // Formulario editar evento
    Route::put('/eventos/{id}', [EventController::class, 'update'])->name('events.update'); // Actualiza evento (PUT)
    Route::patch('/eventos/{id}', [EventController::class, 'update']); // Actualiza evento (PATCH)
    Route::delete('/eventos/{id}', [EventController::class, 'destroy'])->name('events.destroy'); // Elimina evento
});