// Importamos Head y Link desde Inertia para el título de página y la navegación sin recargar.
import { Head, Link, usePage } from '@inertiajs/react';
// Importamos el Header compartido para mantener la navegación y el estado de sesión.
import Header from '@/Components/Header';

// Definimos el componente Show recibiendo el evento desde EventController@show.
export default function Show({ event }) {
    // Obtenemos el usuario autenticado desde las props compartidas si existe.
    const { auth } = usePage().props;
    // Extraemos el objeto user o null.
    const user = auth?.user ?? null;

    // Formateamos el precio en pesos argentinos o "Entrada libre" si vale 0.
    const formatPrice = (price, note) => {
        // Convertimos el valor a número.
        const numericPrice = Number(price ?? 0);
        // Si es gratuito, devolvemos el texto correspondiente.
        if (numericPrice === 0) {
            return note ? `Entrada libre (${note})` : 'Entrada libre';
        }
        // Formateamos el importe con separadores de miles.
        const formatted = `$${numericPrice.toLocaleString('es-AR')}`;
        // Sumamos la nota aclaratoria si está presente.
        return note ? `${formatted} · ${note}` : formatted;
    };

    // Retornamos el JSX de la página de detalle del evento.
    return (
        // Contenedor principal a pantalla completa con fondo oscuro.
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
            {/* Título dinámico en la pestaña del navegador. */}
            <Head title={`${event.title} - Ascenso Neuquino`} />

            {/* Barra de navegación superior. */}
            <Header />

            {/* Contenido principal centrado. */}
            <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Barra superior con enlace para volver al listado y acceso rápido a editar si corresponde. */}
                <div className="flex items-center justify-between gap-4 mb-6">
                    {/* Enlace para regresar a la cartelera principal. */}
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-sm font-medium text-slate-200 transition"
                    >
                        ← Volver a partidos
                    </Link>

                    {/* Si hay sesión iniciada, mostramos un acceso directo al panel o edición. */}
                    {user && (
                        <div className="flex items-center gap-2">
                            {/* Si el usuario logueado es el creador del evento, mostramos botón Editar. */}
                            {event.user_id === user.id && (
                                <Link
                                    href={`/eventos/${event.id}/editar`}
                                    className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-sm font-semibold transition"
                                >
                                    Editar partido
                                </Link>
                            )}
                            {/* Acceso al Dashboard privado. */}
                            <Link
                                href="/dashboard"
                                className="px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-sm font-semibold transition"
                            >
                                Ir al Dashboard
                            </Link>
                        </div>
                    )}
                </div>

                {/* Tarjeta principal de detalle del partido. */}
                <article className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                    {/* Imagen principal del evento. */}
                    <div className="h-64 sm:h-80 bg-slate-800 relative overflow-hidden">
                        {/* Si existe imagen, la renderizamos; si no, mostramos aviso visual. */}
                        {event.image ? (
                            <img
                                src={event.image}
                                alt={event.title}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-500 text-sm">
                                Sin imagen disponible para este partido
                            </div>
                        )}

                        {/* Badge con la categoría vinculada desde MySQL. */}
                        <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-slate-950/85 text-emerald-400 text-xs font-bold border border-slate-800">
                            {event.category?.name ?? 'Sin categoría'}
                        </span>
                    </div>

                    {/* Información detallada del encuentro. */}
                    <div className="p-6 sm:p-8 space-y-6">
                        {/* Título y datos de fecha, hora y cancha. */}
                        <div>
                            {/* Fecha y hora del partido. */}
                            <p className="text-sm font-semibold text-emerald-400">
                                {event.date} {event.time ? `· ${event.time}` : ''}
                            </p>
                            {/* Título principal del encuentro. */}
                            <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
                                {event.title}
                            </h1>
                            {/* Ubicación o estadio. */}
                            <p className="text-slate-400 mt-2 text-sm sm:text-base">
                                Cancha / Ubicación: <strong className="text-slate-200">{event.location}</strong>
                            </p>
                        </div>

                        {/* Bloque destacado con el valor de entrada y organizador. */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/60 border border-slate-800 rounded-xl p-4">
                            {/* Precio de entrada formateado. */}
                            <div>
                                <span className="block text-xs uppercase tracking-wider text-slate-400">
                                    Entrada
                                </span>
                                <span className="text-lg font-bold text-emerald-400 mt-0.5 block">
                                    {formatPrice(event.price, event.price_note)}
                                </span>
                            </div>

                            {/* Organizador o usuario que cargó el evento si viene en la relación user. */}
                            <div>
                                <span className="block text-xs uppercase tracking-wider text-slate-400">
                                    Publicado por
                                </span>
                                <span className="text-sm font-semibold text-slate-200 mt-1 block">
                                    {event.user?.name ?? 'Organizador Ascenso Neuquino'}
                                </span>
                            </div>
                        </div>

                        {/* Descripción completa del partido. */}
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