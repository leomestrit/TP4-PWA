<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\EventController;

Route::get('/', function () {
    return redirect('/events');
});

Route::get('/events', [EventController::class, 'index']);
Route::get('/eventos/{id}', [EventController::class, 'show']);