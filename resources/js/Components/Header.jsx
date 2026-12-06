// Importamos Link y useForm desde Inertia para navegar sin recargar y enviar el logout.
import { Link, useForm, usePage } from '@inertiajs/react';

// Definimos el componente Header y aceptamos props opcionales como onResetFilters.
export default function Header({ onResetFilters }) {
    // Obtenemos las props compartidas globalmente por HandleInertiaRequests (incluye auth y flash).
    const { auth } = usePage().props;
    // Extraemos el usuario autenticado actual o null si es visitante.
    const user = auth?.user ?? null;
    // Inicializamos useForm para gestionar la petición POST a /logout.
    const { post, processing } = useForm();

    // Manejador que envía el cierre de sesión al hacer clic en "Cerrar sesión".
    const handleLogout = (e) => {
        // Prevenimos el comportamiento por defecto del formulario/botón.
        e.preventDefault();
        // Enviamos la solicitud POST hacia la ruta /logout definida en Laravel.
        post('/logout');
    };

    // Ejecuta el callback para limpiar filtros si existe al volver al inicio.
    const handleLogoClick = () => {
        // Verificamos que onResetFilters haya sido pasada como función.
        if (typeof onResetFilters === 'function') {
            // Limpiamos los filtros activos en la vista padre.
            onResetFilters();
        }
    };

    // Retornamos la estructura JSX de la barra superior.
    return (
        // Encabezado fijo/superior con fondo oscuro, borde inferior y desenfoque sutil.
        <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800">
            {/* Contenedor centrado con ancho máximo y espaciado horizontal responsivo. */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
                {/* Enlace principal hacia la portada de eventos. */}
                <Link
                    href="/"
                    onClick={handleLogoClick}
                    className="flex items-center gap-3 group"
                >
                    {/* Insignia visual con las iniciales del proyecto. */}
                    <span className="w-9 h-9 rounded-xl bg-emerald-500 text-slate-950 font-black flex items-center justify-center text-sm shadow-sm group-hover:bg-emerald-400 transition">
                        AN
                    </span>
                    {/* Nombre principal y subtítulo regional de la plataforma. */}
                    <div className="leading-tight">
                        {/* Título de marca en texto claro y negrita. */}
                        <span className="block font-extrabold tracking-tight text-white text-base sm:text-lg">
                            Ascenso Neuquino
                        </span>
                        {/* Subtítulo descriptivo en tono verde esmeralda. */}
                        <span className="block text-[11px] font-medium text-emerald-400">
                            Fútbol del Interior · Neuquén
                        </span>
                    </div>
                </Link>

                {/* Navegación principal y acciones de cuenta. */}
                <nav className="flex items-center gap-2 sm:gap-4 text-sm">
                    {/* Enlace directo al listado de partidos. */}
                    <Link
                        href="/"
                        className="px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/70 transition font-medium"
                    >
                        Partidos
                    </Link>

                    {/* Renderizado condicional según si el usuario está autenticado o es invitado. */}
                    {user ? (
                        // Contenedor para acciones de usuario logueado.
                        <div className="flex items-center gap-2 sm:gap-3">
                            {/* Enlace hacia el panel privado de gestión (/dashboard). */}
                            <Link
                                href="/dashboard"
                                className="px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 border border-emerald-500/30 font-semibold transition"
                            >
                                Dashboard
                            </Link>

                            {/* Nombre del usuario visible en pantallas medianas y grandes. */}
                            <span className="hidden md:inline text-xs text-slate-400">
                                Hola, <strong className="text-slate-200">{user.name}</strong>
                            </span>

                            {/* Formulario para cerrar sesión de forma segura mediante POST. */}
                            <form onSubmit={handleLogout} className="inline">
                                {/* Botón de cierre de sesión con estado de carga. */}
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white text-xs sm:text-sm font-medium transition cursor-pointer disabled:opacity-50"
                                >
                                    {processing ? 'Saliendo...' : 'Cerrar sesión'}
                                </button>
                            </form>
                        </div>
                    ) : (
                        // Contenedor para visitantes sin sesión iniciada.
                        <div className="flex items-center gap-2">
                            {/* Enlace a la pantalla de inicio de sesión. */}
                            <Link
                                href="/login"
                                className="px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition font-medium"
                            >
                                Ingresar
                            </Link>
                            {/* Enlace destacado hacia el registro de organizadores/usuarios. */}
                            <Link
                                href="/register"
                                className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold transition"
                            >
                                Registrarse
                            </Link>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
}