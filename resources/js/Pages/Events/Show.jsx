// Importa Head, Link y usePage desde Inertia para navegación, título y datos de sesión
import { Head, Link, usePage } from '@inertiajs/react';
// Importa el componente Header compartido
import Header from '@/Components/Header';

// Define la página de detalle para un evento específico
export default function Show({ event }) {
    // Lee las props compartidas de Inertia para obtener auth
    const { auth } = usePage().props;
    // Extrae el usuario autenticado o null si es visitante
    const user = auth?.user ?? null;
    // Ruta de respaldo si falla la carga de la imagen principal
    const fallbackImage = '/storage/events/default.jpg';

    // Formatea el valor de entrada en pesos argentinos o indica entrada libre
    const formatPrice = (price, note) => {
        // Convierte el precio a número
        const numericPrice = Number(price ?? 0);
        // Si es 0, retorna texto de entrada libre
        if (numericPrice === 0) {
            return note ? `Entrada libre (${note})` : 'Entrada libre';
        }
        // Formatea el monto en formato argentino
        const formatted = `$${numericPrice.toLocaleString('es-AR')}`;
        // Agrega la nota si existe
        return note ? `${formatted} · ${note}` : formatted;
    };

    // Retorna el JSX de la vista de detalle
    return (
        // Contenedor principal de la página
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
            {/* Establece el título de la pestaña con el nombre del partido */}
            <Head title={`${event.title} - Ascenso Neuquino`} />

            {/* Renderiza la barra superior */}
            <Header />

            {/* Contenedor central del contenido */}
            <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Fila superior con volver y acciones del usuario */}
                <div className="flex items-center justify-between gap-4 mb-6">
                    {/* Link para volver a la cartelera */}
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-sm font-medium text-slate-200 transition"
                    >
                        ← Volver a partidos
                    </Link>

                    {/* Muestra acciones adicionales si hay usuario logueado */}
                    {user && (
                        <div className="flex items-center gap-2">
                            {/* Muestra botón Editar solo si el usuario es el autor del evento */}
                            {event.user_id === user.id && (
                                <Link
                                    href={`/eventos/${event.id}/editar`}
                                    className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-sm font-semibold transition"
                                >
                                    Editar partido
                                </Link>
                            )}
                            {/* Acceso directo al Dashboard */}
                            <Link
                                href="/dashboard"
                                className="px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-sm font-semibold transition"
                            >
                                Ir al Dashboard
                            </Link>
                        </div>
                    )}
                </div>

                {/* Tarjeta con toda la información del partido */}
                <article className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                    {/* Contenedor de imagen de cabecera */}
                    <div className="h-64 sm:h-80 bg-slate-800 relative overflow-hidden">
                        {/* Muestra event.image si existe, o un aviso si no hay imagen */}
                        {event.image ? (
                            <img
                                // Usa la ruta guardada en event.image
                                src={event.image}
                                // Texto alternativo con el título del evento
                                alt={event.title}
                                // Cubre el contenedor manteniendo proporción
                                className="w-full h-full object-cover"
                                // Si falla la carga, intenta usar fallbackImage una vez
                                onError={(e) => {
                                    // Evita bucles si fallbackImage también fallara
                                    e.currentTarget.onerror = null;
                                    // Reemplaza por imagen de respaldo
                                    e.currentTarget.src = fallbackImage;
                                }}
                            />
                        ) : (
                            // Mensaje cuando el evento no tiene imagen asignada
                            <div className="w-full h-full flex items-center justify-center text-slate-500 text-sm">
                                Sin imagen disponible para este partido
                            </div>
                        )}

                        {/* Etiqueta con el nombre de la categoría */}
                        <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-slate-950/85 text-emerald-400 text-xs font-bold border border-slate-800">
                            {event.category?.name ?? event.category ?? 'Sin categoría'}
                        </span>
                    </div>

                    {/* Cuerpo con detalles del partido */}
                    <div className="p-6 sm:p-8 space-y-6">
                        {/* Encabezado con fecha, título y cancha */}
                        <div>
                            {/* Fecha y hora */}
                            <p className="text-sm font-semibold text-emerald-400">
                                {event.date} {event.time ? `· ${event.time}` : ''}
                            </p>
                            {/* Título principal */}
                            <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
                                {event.title}
                            </h1>
                            {/* Ubicación */}
                            <p className="text-slate-400 mt-2 text-sm sm:text-base">
                                Cancha / Ubicación: <strong className="text-slate-200">{event.location}</strong>
                            </p>
                        </div>

                        {/* Cuadro con precio y organizador */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/60 border border-slate-800 rounded-xl p-4">
                            {/* Precio de entrada */}
                            <div>
                                <span className="block text-xs uppercase tracking-wider text-slate-400">
                                    Entrada
                                </span>
                                <span className="text-lg font-bold text-emerald-400 mt-0.5 block">
                                    {formatPrice(event.price, event.price_note)}
                                </span>
                            </div>

                            {/* Usuario que publicó el partido */}
                            <div>
                                <span className="block text-xs uppercase tracking-wider text-slate-400">
                                    Publicado por
                                </span>
                                <span className="text-sm font-semibold text-slate-200 mt-1 block">
                                    {event.user?.name ?? 'Organizador Ascenso Neuquino'}
                                </span>
                            </div>
                        </div>

                        {/* Descripción completa */}
                        <div>
                            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
                                Detalles del encuentro
                            </h2>
                            <p className="text-slate-300 leading-relaxed whitespace-pre-line">
                                {event.description}
                            </p>
                        </div>
                    </div>
                </article>
            </main>
        </div>
    );
}