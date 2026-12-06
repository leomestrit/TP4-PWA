// Importamos Head, Link, router, useForm y usePage desde Inertia para navegación, formularios y props compartidas.
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';

// Definimos el componente Dashboard recibiendo events paginados y categories desde DashboardController.
export default function Dashboard({ events, categories = [] }) {
    // Obtenemos auth (usuario logueado) y flash (mensajes de éxito/aviso) desde las props compartidas de Inertia.
    const { auth, flash } = usePage().props;
    // Inicializamos useForm para enviar la petición POST de cierre de sesión a /logout.
    const { post, processing } = useForm();

    // Extraemos el arreglo de eventos de la página actual desde el paginador de Laravel.
    const eventList = events?.data ?? [];
    // Extraemos los enlaces de paginación generados por Laravel.
    const paginationLinks = events?.links ?? [];

    // Maneja el envío del formulario para cerrar la sesión actual.
    const handleLogout = (e) => {
        // Evitamos la recarga completa del navegador.
        e.preventDefault();
        // Enviamos POST a /logout para invalidar la sesión en el backend.
        post('/logout');
    };

    // Maneja la eliminación de un evento previa confirmación del usuario.
    const handleDelete = (event) => {
        // Pedimos confirmación explícita antes de borrar el registro.
        const confirmed = window.confirm(
            `¿Seguro que querés eliminar el partido "${event.title}"? Esta acción no se puede deshacer.`
        );
        // Si el usuario cancela, no enviamos ninguna petición.
        if (!confirmed) {
            return;
        }

        // Enviamos la petición DELETE a /eventos/{id} conservando la posición del scroll.
        router.delete(`/eventos/${event.id}`, {
            // Mantiene el scroll actual de la pantalla tras eliminar.
            preserveScroll: true,
        });
    };

    // Formateamos el precio para mostrar "Entrada libre" en 0 o el monto en pesos.
    const formatPrice = (price) => {
        // Convertimos el valor a número.
        const numeric = Number(price ?? 0);
        // Si es 0, devolvemos "Entrada libre".
        if (numeric === 0) {
            return 'Entrada libre';
        }
        // Devolvemos el monto formateado en formato regional argentino.
        return `$${numeric.toLocaleString('es-AR')}`;
    };

    // Retornamos la estructura JSX del Dashboard privado.
    return (
        // Contenedor principal de pantalla completa con fondo oscuro.
        <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8">
            {/* Definimos el título de la pestaña del navegador. */}
            <Head title="Dashboard - Ascenso Neuquino" />

            {/* Contenedor centrado con ancho máximo. */}
            <div className="max-w-6xl mx-auto space-y-6">
                {/* Tarjeta superior con información de sesión y botones de acción. */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Bloque izquierdo: título del panel y datos del usuario autenticado. */}
                    <div>
                        {/* Título principal del panel privado. */}
                        <h1 className="text-2xl font-bold text-emerald-400">Panel privado</h1>
                        {/* Mostramos nombre y correo del usuario autenticado o respaldo si fuera invitado. */}
                        <p className="text-sm text-slate-400 mt-1">
                            Sesión iniciada como:{' '}
                            <span className="text-white font-semibold">
                                {auth?.user ? `${auth.user.name} (${auth.user.email})` : 'Invitado'}
                            </span>
                        </p>
                    </div>

                    {/* Bloque derecho: ir a eventos públicos, crear nuevo partido y cerrar sesión. */}
                    <div className="flex flex-wrap items-center gap-3">
                        {/* Enlace al listado público de partidos. */}
                        <Link
                            href="/"
                            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium transition"
                        >
                            Ver eventos
                        </Link>

                        {/* Botón principal para ir al formulario de creación de evento. */}
                        <Link
                            href="/eventos/crear"
                            className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold transition"
                        >
                            + Nuevo partido
                        </Link>

                        {/* Formulario que dispara el cierre de sesión mediante POST. */}
                        <form onSubmit={handleLogout}>
                            {/* Botón deshabilitado mientras processing sea verdadero. */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium cursor-pointer disabled:opacity-50 transition"
                            >
                                {processing ? 'Cerrando...' : 'Cerrar sesión'}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Mensaje flash de éxito enviado desde el controlador tras crear, editar o eliminar. */}
                {flash?.success && (
                    <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 px-4 py-3 rounded-xl text-sm font-medium">
                        {flash.success}
                    </div>
                )}

                {/* Resumen rápido de cantidad de partidos y categorías cargadas. */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Tarjeta con el total de partidos en el paginador. */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                        <span className="text-xs uppercase tracking-wider text-slate-400">
                            Partidos registrados
                        </span>
                        <p className="text-3xl font-black text-white mt-1">
                            {events?.total ?? eventList.length}
                        </p>
                    </div>

                    {/* Tarjeta con la cantidad de categorías disponibles en la base de datos. */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
                        <span className="text-xs uppercase tracking-wider text-slate-400">
                            Categorías activas
                        </span>
                        <p className="text-3xl font-black text-emerald-400 mt-1">
                            {categories.length}
                        </p>
                    </div>
                </div>

                {/* Tabla de gestión de eventos (CRUD). */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                    {/* Encabezado de la sección de tabla. */}
                    <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
                        <h2 className="text-lg font-bold text-white">Gestión de partidos</h2>
                        <span className="text-xs text-slate-400">
                            Página {events?.current_page ?? 1} de {events?.last_page ?? 1}
                        </span>
                    </div>

                    {/* Si hay partidos en la página actual, renderizamos la tabla; si no, mensaje vacío. */}
                    {eventList.length > 0 ? (
                        // Contenedor con scroll horizontal en pantallas pequeñas.
                        <div className="overflow-x-auto">
                            {/* Tabla con ancho completo y filas separadas. */}
                            <table className="w-full text-left border-collapse text-sm">
                                {/* Cabecera de columnas. */}
                                <thead>
                                    <tr className="border-b border-slate-800 text-xs uppercase text-slate-400 bg-slate-950/50">
                                        <th className="py-3 px-4">Partido</th>
                                        <th className="py-3 px-4">Categoría</th>
                                        <th className="py-3 px-4">Fecha</th>
                                        <th className="py-3 px-4">Cancha</th>
                                        <th className="py-3 px-4">Precio</th>
                                        <th className="py-3 px-4 text-right">Acciones</th>
                                    </tr>
                                </thead>

                                {/* Cuerpo con las filas de eventos. */}
                                <tbody className="divide-y divide-slate-800">
                                    {/* Iteramos cada partido del arreglo paginado. */}
                                    {eventList.map((event) => (
                                        // Fila individual por evento.
                                        <tr key={event.id} className="hover:bg-slate-800/40 transition">
                                            {/* Columna miniatura + título del evento. */}
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-3">
                                                    {/* Miniatura si existe imagen. */}
                                                    {event.image && (
                                                        <img
                                                            src={event.image}
                                                            alt={event.title}
                                                            className="w-12 h-10 rounded-lg object-cover border border-slate-700 shrink-0"
                                                        />
                                                    )}
                                                    {/* Título del partido. */}
                                                    <span className="font-semibold text-white">
                                                        {event.title}
                                                    </span>
                                                </div>
                                            </td>

                                            {/* Columna categoría obtenida de la relación Eloquent. */}
                                            <td className="py-3.5 px-4 text-emerald-400 font-medium">
                                                {event.category?.name ?? 'Sin categoría'}
                                            </td>

                                            {/* Columna fecha y hora opcional. */}
                                            <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap">
                                                {event.date} {event.time ? `· ${event.time}` : ''}
                                            </td>

                                            {/* Columna ubicación/cancha. */}
                                            <td className="py-3.5 px-4 text-slate-300">
                                                {event.location}
                                            </td>

                                            {/* Columna precio formateado. */}
                                            <td className="py-3.5 px-4 text-slate-200 font-semibold whitespace-nowrap">
                                                {formatPrice(event.price)}
                                            </td>

                                            {/* Columna de acciones: Ver, Editar y Eliminar. */}
                                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                                <div className="inline-flex items-center gap-2">
                                                    {/* Enlace al detalle público del partido. */}
                                                    <Link
                                                        href={`/eventos/${event.id}`}
                                                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition"
                                                    >
                                                        Ver
                                                    </Link>

                                                    {/* Enlace al formulario de edición del partido. */}
                                                    <Link
                                                        href={`/eventos/${event.id}/editar`}
                                                        className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-xs font-semibold transition"
                                                    >
                                                        Editar
                                                    </Link>

                                                    {/* Botón para eliminar el partido con confirmación. */}
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(event)}
                                                        className="px-2.5 py-1 rounded-lg bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 text-xs font-semibold cursor-pointer transition"
                                                    >
                                                        Eliminar
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        // Estado vacío cuando aún no hay partidos cargados.
                        <div className="p-10 text-center">
                            <p className="text-slate-300 font-medium">
                                Todavía no hay partidos cargados en este panel.
                            </p>
                            <Link
                                href="/eventos/crear"
                                className="inline-block mt-4 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold transition"
                            >
                                Cargar primer partido
                            </Link>
                        </div>
                    )}

                    {/* Controles de paginación si hay más de una página. */}
                    {paginationLinks.length > 3 && (
                        <div className="px-6 py-4 border-t border-slate-800 flex flex-wrap items-center justify-end gap-1.5">
                            {/* Recorremos cada link de paginación. */}
                            {paginationLinks.map((link, index) => {
                                // Si no tiene URL (ej. botón deshabilitado), mostramos span.
                                if (!link.url) {
                                    return (
                                        <span
                                            key={index}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                            className="px-3 py-1.5 rounded-lg bg-slate-950/50 border border-slate-800 text-slate-600 text-xs"
                                        />
                                    );
                                }

                                // Si tiene URL, renderizamos <Link> de Inertia.
                                return (
                                    <Link
                                        key={index}
                                        href={link.url}
                                        preserveScroll
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                        className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
                                            link.active
                                                ? 'bg-emerald-500 border-emerald-500 text-slate-950'
                                                : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                                        }`}
                                    />
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}