# ⚽ Ascenso Neuquino — Proyecto Integrador (TP4: Laravel + Inertia + React + MySQL)

Plataforma web comunitaria desarrollada para la asignatura **Programación Web Avanzada**, destinada a la consulta de partidos, fixtures y encuentros del fútbol regional de la provincia del Neuquén (LIFUNE) y las categorías de ascenso de Argentina (Torneo Regional Federal, Torneo Federal A).

En esta etapa (**TP4**) se migró la aplicación frontend desarrollada en el TP3 hacia una arquitectura full-stack utilizando **Laravel 12**, **Inertia.js**, **React**, **Tailwind CSS** y **MySQL** (gestionado con **phpMyAdmin**).

---

## 🚀 Funcionalidades Implementadas

- **Persistencia en MySQL (`eventos_db`):** Creación y migración de la tabla `events` con esquema completo (`title`, `description`, `category`, `date`, `time`, `location`, `image`, `price`, `price_note`).
- **Carga Inicial con Seeders (`EventSeeder`):** Poblado automático de los 8 partidos iniciales de LIFUNE y torneos federales mediante Eloquent.
- **Consulta Ordenada en el Backend (`EventController@index`):** Obtención de partidos desde la base de datos ordenados cronológicamente por fecha (`Event::orderBy('date')->get()`), del más próximo al más lejano.
- **Integración SPA sin API REST (Inertia.js):** Inyección directa de props desde Laravel hacia las vistas React (`Events/Index` y `Events/Show`).
- **Filtrado Dinámico y Búsqueda en Tiempo Real:** Filtrado combinado por categoría (`Todos`, `LIFUNE A`, `LIFUNE B`, `Torneo Regional Federal`, `Torneo Federal A`) y búsqueda instantánea por título, descripción o estadio.
- **Vista de Detalle de Evento (Desafío Opcional):** Ruta dinámica `GET /eventos/{id}` respaldada por `Event::findOrFail($id)`, vista dedicada `Events/Show.jsx` y navegación fluida mediante el componente `<Link>` de Inertia.js.
- **Diseño Responsive con Tailwind CSS v4:** Interfaz adaptable a dispositivos móviles, tablets y escritorio.

---

## 📂 Estructura Principal del Proyecto

```text
TP4-PWA/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── EventController.php      # Lógica de listado (index) y detalle (show)
│   │   └── Middleware/
│   │       └── HandleInertiaRequests.php
│   └── Models/
│       └── Event.php                    # Modelo Eloquent con $fillable configurado
├── database/
│   ├── migrations/                      # Creación de tabla events y columnas time / price_note
│   └── seeders/
│       └── EventSeeder.php              # Carga inicial de los 8 partidos en MySQL
├── resources/
│   ├── css/
│   │   └── app.css                      # Configuración de Tailwind CSS v4 (@import 'tailwindcss')
│   ├── js/
│   │   ├── Components/                  # Componentes reutilizables migrados del TP3
│   │   │   ├── CategoryCard.jsx
│   │   │   ├── CategoryList.jsx
│   │   │   ├── EventCard.jsx            # Conectado con <Link href={`/eventos/${event.id}`}>
│   │   │   ├── EventList.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Hero.jsx
│   │   │   └── SearchBar.jsx
│   │   ├── Pages/
│   │   │   └── Events/
│   │   │       ├── Index.jsx            # Página principal de eventos (recibe events por props)
│   │   │       └── Show.jsx             # Página de detalle individual del partido
│   │   └── app.jsx                      # Punto de entrada Inertia + React + importación de CSS
│   └── views/
│       └── app.blade.php                # Plantilla raíz HTML con directivas @vite e @inertia
└── routes/
    └── web.php                          # Definición de rutas /, /events y /eventos/{id}
```

---

## 🗄️ Modelo de Datos (`events`)

La tabla `events` en la base de datos `eventos_db` cuenta con los siguientes campos:

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | `BIGINT UNSIGNED` | Identificador único autoincremental |
| `title` | `VARCHAR(255)` | Título del encuentro (ej. *Maronese vs. Independiente de Neuquén*) |
| `description` | `TEXT` | Reseña y detalles del partido |
| `category` | `VARCHAR(100)` | Torneo o división (`LIFUNE A`, `LIFUNE B`, `Torneo Federal A`, etc.) |
| `date` | `DATE` | Fecha del partido (`YYYY-MM-DD`) |
| `time` | `VARCHAR(50)` | Horario del encuentro (ej. `16:00 hs`) |
| `location` | `VARCHAR(255)` | Estadio o cancha donde se disputa |
| `image` | `TEXT` | URL de la imagen ilustrativa del partido |
| `price` | `DECIMAL(10, 2)` | Valor de la entrada (`0.00` si es gratuita) |
| `price_note` | `VARCHAR(255)` (nullable) | Aclaración opcional (ej. *Bono contribución opcional*, *Entrada libre*) |
| `created_at` / `updated_at` | `TIMESTAMP` | Marcas de tiempo gestionadas por Laravel |

---

## 🔗 Rutas Configuradas (`routes/web.php`)

- `GET /` — Redirige al listado principal de eventos (`/events`).
- `GET /events` — Ejecuta `EventController@index`, consulta los partidos ordenados por fecha ascendente y renderiza `Events/Index.jsx`.
- `GET /eventos/{id}` — Ejecuta `EventController@show`, busca el partido mediante `Event::findOrFail($id)` (devolviendo `404` si no existe) y renderiza `Events/Show.jsx`.

---

## ⚙️ Instalación y Ejecución Local

### Requisitos previos
- **PHP >= 8.2** y **Composer**
- **Node.js** y **NPM**
- **XAMPP** (servicios **MySQL** y **Apache** activos para acceder a phpMyAdmin)

### Pasos para levantar el proyecto

1. **Clonar el repositorio e ingresar al directorio:**
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd TP4-PWA
   ```

2. **Instalar dependencias de backend y frontend:**
   ```bash
   composer install
   npm install
   ```

3. **Configurar el entorno (`.env`):**
   Copiar `.env.example` a `.env`, generar la clave de aplicación y configurar la conexión a MySQL:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   Verificar las variables de base de datos en `.env`:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=eventos_db
   DB_USERNAME=root
   DB_PASSWORD=
   ```

4. **Crear la base de datos en phpMyAdmin:**
   Ingresar a `http://localhost/phpmyadmin` y crear la base de datos `eventos_db` con cotejamiento `utf8mb4_unicode_ci`.

5. **Ejecutar migraciones y cargar datos iniciales (Seeder):**
   ```bash
   php artisan migrate
   php artisan db:seed --class=EventSeeder
   ```

6. **Iniciar los servidores de desarrollo (en dos terminales simultáneas):**
   - **Terminal 1 (Backend Laravel):**
     ```bash
     php artisan serve
     ```
   - **Terminal 2 (Frontend Vite):**
     ```bash
     npm run dev
     ```

7. **Abrir en el navegador:**
   Ingresar a `http://127.0.0.1:8000/events`.

---

## 🛠️ Tecnologías Utilizadas

- **Laravel 12** — Framework PHP para arquitectura MVC, rutas, migraciones, seeders y ORM Eloquent.
- **Inertia.js** — Adaptador que conecta Laravel con React sin necesidad de construir una API REST separada.
- **React** — Biblioteca para la interfaz de usuario basada en componentes funcionales y hooks (`useState`).
- **Tailwind CSS v4** — Framework de utilidades CSS para diseño moderno y adaptable.
- **MySQL & phpMyAdmin** — Motor de base de datos relacional y herramienta de administración visual.
- **Vite** — Empaquetador y servidor de desarrollo frontend con recarga en caliente.

---

## 👨‍💻 Información Académica

- **Asignatura:** Programación Web Avanzada
- **Trabajo Práctico:** TP4 — Integración Backend con Laravel, Inertia.js y MySQL
- **Proyecto:** Ascenso Neuquino