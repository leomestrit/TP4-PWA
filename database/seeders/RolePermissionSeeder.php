<?php // Abre la etiqueta PHP del archivo del seeder.

namespace Database\Seeders; // Define el namespace `Database\Seeders`.

use App\Models\Permission; // Importa el modelo `Permission` para crear o buscar permisos.
use App\Models\Role; // Importa el modelo `Role` para crear o buscar roles.
use App\Models\User; // Importa el modelo `User` para crear o asignar usuarios a roles.
use Illuminate\Database\Seeder; // Importa la clase base `Seeder` de Laravel.
use Illuminate\Support\Facades\Hash; // Importa `Hash` para encriptar contraseñas de usuarios semilla.

class RolePermissionSeeder extends Seeder // Declara la clase `RolePermissionSeeder`.
{
    public function run(): void // Ejecuta la inicialización de roles, permisos y usuarios de prueba.
    {
        $permissionsData = [ // Define los permisos granulares del sistema sobre eventos.
            [
                'name' => 'events.view.any', // Identificador único para ver cualquier evento.
                'label' => 'Visualizar cualquier evento', // Descripción legible del permiso.
            ], // Cierra definición del permiso `events.view.any`.
            [
                'name' => 'events.update.any', // Identificador único para editar cualquier evento.
                'label' => 'Editar cualquier evento', // Descripción legible del permiso.
            ], // Cierra definición del permiso `events.update.any`.
            [
                'name' => 'events.delete.any', // Identificador único para eliminar cualquier evento.
                'label' => 'Eliminar cualquier evento', // Descripción legible del permiso.
            ], // Cierra definición del permiso `events.delete.any`.
            [
                'name' => 'events.manage.own', // Identificador único para gestionar eventos propios.
                'label' => 'Gestionar eventos propios', // Descripción legible del permiso.
            ], // Cierra definición del permiso `events.manage.own`.
        ]; // Cierra el arreglo `$permissionsData`.

        $permissions = []; // Inicializa un arreglo para guardar las instancias `Permission` creadas o encontradas.
        foreach ($permissionsData as $permData) { // Recorre cada permiso definido anteriormente.
            $permissions[$permData['name']] = Permission::firstOrCreate( // Busca por `name` o crea el permiso sin duplicar.
                ['name' => $permData['name']], // Criterio único de búsqueda en `permissions`.
                ['label' => $permData['label']] // Datos adicionales al crear el permiso.
            ); // Cierra `firstOrCreate` de permiso.
        } // Cierra el bucle de permisos.

        $adminRole = Role::firstOrCreate( // Busca o crea el rol Administrador.
            ['name' => 'admin'], // Identificador único del rol `admin`.
            ['label' => 'Administrador'] // Etiqueta legible del rol.
        ); // Cierra creación/búsqueda del rol `admin`.

        $organizerRole = Role::firstOrCreate( // Busca o crea el rol Organizador.
            ['name' => 'organizer'], // Identificador único del rol `organizer`.
            ['label' => 'Organizador'] // Etiqueta legible del rol.
        ); // Cierra creación/búsqueda del rol `organizer`.

        $adminRole->permissions()->sync([ // Sincroniza los permisos globales del Administrador en `permission_role`.
            $permissions['events.view.any']->id, // Permite ver cualquier evento.
            $permissions['events.update.any']->id, // Permite editar cualquier evento.
            $permissions['events.delete.any']->id, // Permite eliminar cualquier evento.
            $permissions['events.manage.own']->id, // También puede gestionar sus propios eventos.
        ]); // Cierra `sync()` de permisos del Administrador.

        $organizerRole->permissions()->sync([ // Sincroniza los permisos limitados del Organizador en `permission_role`.
            $permissions['events.manage.own']->id, // Solo gestiona eventos asociados a su propio `user_id`.
        ]); // Cierra `sync()` de permisos del Organizador.

        $adminUser = User::firstOrCreate( // Crea o recupera el usuario Administrador exclusivamente por Seeder.
            ['email' => 'admin@ascensoneuquino.local'], // Correo único del usuario administrador.
            [
                'name' => 'Administrador General', // Nombre visible del administrador.
                'password' => Hash::make('password'), // Contraseña inicial encriptada para entorno local.
            ] // Cierra datos de creación del usuario administrador.
        ); // Cierra `firstOrCreate` del usuario administrador.

        $adminUser->roles()->syncWithoutDetaching([$adminRole->id]); // Asigna el rol `admin` en `role_user` sin borrar otros roles previos.

        $organizerUser = User::firstOrCreate( // Crea o recupera un usuario Organizador de ejemplo.
            ['email' => 'organizador@ascensoneuquino.local'], // Correo único del usuario organizador.
            [
                'name' => 'Organizador Demo', // Nombre visible del organizador.
                'password' => Hash::make('password'), // Contraseña inicial encriptada para entorno local.
            ] // Cierra datos de creación del usuario organizador.
        ); // Cierra `firstOrCreate` del usuario organizador.

        $organizerUser->roles()->syncWithoutDetaching([$organizerRole->id]); // Asigna el rol `organizer` en `role_user`.
    } // Cierra el método `run()`.
} // Cierra la clase `RolePermissionSeeder`.