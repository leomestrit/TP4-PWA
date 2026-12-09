<?php // Abre la etiqueta PHP del seeder de roles, permisos y usuarios.

namespace Database\Seeders; // Define el namespace de los seeders de Laravel.

use App\Models\Permission; // Importa el modelo propio Permission.
use App\Models\Role; // Importa el modelo propio Role.
use App\Models\User; // Importa el modelo User para crear/asignar usuarios semilla.
use Illuminate\Database\Seeder; // Importa la clase base Seeder.
use Illuminate\Support\Facades\Hash; // Importa Hash para hashear contraseñas de forma segura.

class RolePermissionSeeder extends Seeder // Declara la clase RolePermissionSeeder.
{
    public function run(): void // Ejecuta la carga inicial de permisos, roles y usuarios.
    {
        $permissionsData = [ // Lista de permisos granulares sobre eventos.
            [
                'name' => 'events.view.any', // Identificador único para ver cualquier evento.
                'label' => 'Visualizar cualquier evento', // Etiqueta legible del permiso.
            ], // Cierra definición de events.view.any.
            [
                'name' => 'events.update.any', // Identificador único para editar cualquier evento.
                'label' => 'Editar cualquier evento', // Etiqueta legible del permiso.
            ], // Cierra definición de events.update.any.
            [
                'name' => 'events.delete.any', // Identificador único para eliminar cualquier evento.
                'label' => 'Eliminar cualquier evento', // Etiqueta legible del permiso.
            ], // Cierra definición de events.delete.any.
            [
                'name' => 'events.manage.own', // Identificador único para gestionar eventos propios.
                'label' => 'Gestionar eventos propios', // Etiqueta legible del permiso.
            ], // Cierra definición de events.manage.own.
        ]; // Cierra el arreglo de permisos.

        $permissions = []; // Arreglo auxiliar para guardar los modelos Permission creados o encontrados.
        foreach ($permissionsData as $permData) { // Recorre cada permiso definido.
            $permissions[$permData['name']] = Permission::firstOrCreate( // Busca por name o crea el registro.
                ['name' => $permData['name']], // Criterio único en la tabla permissions.
                ['label' => $permData['label']] // Campos adicionales al crear.
            ); // Cierra firstOrCreate de Permission.
        } // Cierra el foreach de permisos.

        $adminRole = Role::firstOrCreate( // Busca o crea el rol Administrador.
            ['name' => 'admin'], // Identificador único del rol admin.
            ['label' => 'Administrador'] // Etiqueta legible del rol.
        ); // Cierra firstOrCreate de rol admin.

        $organizerRole = Role::firstOrCreate( // Busca o crea el rol Organizador.
            ['name' => 'organizer'], // Identificador único del rol organizer.
            ['label' => 'Organizador'] // Etiqueta legible del rol.
        ); // Cierra firstOrCreate de rol organizer.

        $adminRole->permissions()->sync([ // Sincroniza los permisos del rol admin en permission_role.
            $permissions['events.view.any']->id, // Permite ver cualquier evento.
            $permissions['events.update.any']->id, // Permite editar cualquier evento.
            $permissions['events.delete.any']->id, // Permite eliminar cualquier evento.
            $permissions['events.manage.own']->id, // Permite gestionar eventos propios.
        ]); // Cierra sync() de permisos del admin.

        $organizerRole->permissions()->sync([ // Sincroniza los permisos limitados del rol organizer en permission_role.
            $permissions['events.manage.own']->id, // Solo permite gestionar eventos propios.
        ]); // Cierra sync() de permisos del organizer.

        $adminUser = User::firstOrCreate( // Crea o recupera el usuario Administrador de prueba.
            ['email' => 'admin@ascensoneuquino.local'], // Clave única por correo electrónico.
            [
                'name' => 'Administrador General', // Nombre visible del usuario administrador.
                'password' => Hash::make('password'), // Contraseña inicial para pruebas locales.
            ] // Datos a insertar si no existe.
        ); // Cierra firstOrCreate del usuario admin.

        $adminUser->roles()->syncWithoutDetaching([$adminRole->id]); // Asigna el rol admin en role_user sin borrar otros.

        $organizerUser = User::firstOrCreate( // Crea o recupera el usuario Organizador de prueba.
            ['email' => 'organizador@ascensoneuquino.local'], // Clave única por correo electrónico.
            [
                'name' => 'Organizador Demo', // Nombre visible del usuario organizador.
                'password' => Hash::make('password'), // Contraseña inicial para pruebas locales.
            ] // Datos a insertar si no existe.
        ); // Cierra firstOrCreate del usuario organizador.

        $organizerUser->roles()->syncWithoutDetaching([$organizerRole->id]); // Asigna el rol organizer en role_user.
    } // Cierra el método run().
} // Cierra la clase RolePermissionSeeder.