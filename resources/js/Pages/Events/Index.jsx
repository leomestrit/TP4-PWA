// Importamos useState y useEffect para sincronizar filtros y búsqueda con el servidor.
import { useState, useEffect } from 'react';
// Importamos Head y Link de Inertia para el título de página y navegación SPA.
import { Head, Link, router } from '@inertiajs/react';
// Importamos el componente Header compartido.
import Header from '@/Components/Header';

// Definimos el componente principal de la página pública de eventos.
export default function Index({ events, categories = [], filters = {} }) {
    // Estado local para el texto del buscador inicializado con el filtro recibido desde Laravel.
    const [search, setSearch] = useState(filters.search ?? '');
    // Estado local para la categoría seleccionada ('Todos' por defecto).
    const [selectedCategory, setSelectedCategory] = useState(filters.category ?? 'Todos');

    // Extraemos el arreglo de partidos de la página actual desde el paginador de Laravel.
    const eventList = events?.data ?? [];
    // Extraemos los enlaces de paginación (Anterior, 1, 2, ..., Siguiente).
    const paginationLinks = events?.links ?? [];

    // Efecto que dispara la consulta filtrada al servidor cuando cambian search o selectedCategory.
    useEffect(() => {
        // Aplicamos un pequeño debounce de 250ms para no consultar en cada tecla presionada.
        const timer = setTimeout(() => {
            // Construimos el objeto de parámetros de consulta limpiando valores vacíos o 'Todos'.
            const params = {};
            // Si hay texto en search (sin espacios sobrantes), lo agregamos a params.
            if (search.trim() !== '') {
                params.search = search.trim();
            }
            // Si la categoría es distinta de 'Todos', la agregamos a params.
            if (selectedCategory && selectedCategory !== 'Todos') {
                params.category = selectedCategory;
            }

            // Solicitamos a Inertia actualizar la URL actual con los filtros manteniendo el estado.
            router.get('/', params, {
                // Conserva la posición del scroll al filtrar.
                preserveScroll: true,
                // Mantiene el estado de los componentes montados.
                preserveState: true,
                // Reemplaza la entrada del historial para evitar saturar el botón "Atrás".
                replace: true,
            });
        }, 250);

        // Limpiamos el temporizador si el usuario vuelve a escribir antes de los 250ms.
        return () => clearTimeout(timer);
    }, [search, selectedCategory]);

    // Función auxiliar para restablecer búsqueda y categoría a su estado inicial.
    const handleResetFilters = () => {
        // Vaciamos el input de búsqueda.
        setSearch('');
        // Volvemos la categoría a 'Todos'.
        setSelectedCategory('Todos');
    };

    // Formateamos un valor numérico de precio en pesos argentinos (ARS).
    const formatPrice = (price, note) => {
        // Convertimos el precio a número flotante.
        const numericPrice = Number(price ?? 0);
        // Si el precio es 0, indicamos entrada libre/gratuita.
        if (numericPrice === 0) {
            return note ? `Entrada libre (${note})` : 'Entrada libre';
        }
        // Formateamos el monto con separadores de miles en español argentino.
        const formatted = `$${numericPrice.toLocaleString('es-AR')}`;
        // Agregamos la nota aclaratoria si existe.
        return note ? `${formatted} · ${note}` : formatted;
    };

    // Retornamos el JSX de la vista pública de partidos.
    return (
        // Contenedor principal a pantalla completa con tema oscuro.
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
            {/* Título de la pestaña del navegador. */}
            <Head title="Partidos y Torneos - Ascenso Neuquino" />

            {/* Barra de navegación superior con callback para limpiar filtros. */}
            <Header onResetFilters={handleResetFilters} />

            {/* Contenido principal centrado. */}
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Encabezado introductorio y buscador. */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                    {/* Títulos de la sección principal. */}
                    <div>
                        {/* Etiqueta superior de contexto deportivo. */}
                        <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
                            Agenda Deportiva Provincial
                        </span>
                        {/* Título principal de la portada. */}
                        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                            Próximos partidos en Neuquén
                        </h1>
                        {/* Descripción breve de la cartelera. */}
                        <p className="text-slate-400 mt-1 text-sm sm:text-base">
                            Consultá fechas, canchas, categorías y valores de entrada del fútbol local.
                        </p>
                    </div>

                    {/* Campo de búsqueda por partido o cancha. */}
                    <div className="w-full md:w-80">
                        {/* Etiqueta accesible para el campo de búsqueda. */}
                        <label htmlFor="event-search" className="sr-only">
                            Buscar partido o cancha
                        </label>
                        {/* Input controlado vinculado al estado search. */}
                        <input
                            id="event-search"
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Buscar por equipo, partido o cancha..."
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                        />
                    </div>
                </div>

                {/* Barra de filtros por categoría proveniente de la base de datos. */}
                <div className="flex flex-wrap items-center gap-2 mb-8">
                    {/* Botón para mostrar todas las categorías. */}
                    <button
                        type="button"
                        onClick={() => setSelectedCategory('Todos')}
                        className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                            selectedCategory === 'Todos'
                                ? 'bg-emerald-500 text-slate-950'
                                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
                        }`}
                    >
                        Todos
                    </button>

                    {/* Mapeamos cada categoría cargada desde MySQL. */}
                    {categories.map((category) => {
                        // Determinamos si esta categoría está activa actualmente.
                        const isActive = String(selectedCategory) === String(category.id) || selectedCategory === category.name;
                        // Retornamos el botón correspondiente a la categoría.
                        return (
                            <button
                                key={category.id}
                                type="button"
                                onClick={() => setSelectedCategory(category.id)}
                                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                                    isActive
                                        ? 'bg-emerald-500 text-slate-950'
                                        : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
                                }`}
                            >
                                {category.name}
                            </button>
                        );
                    })}
                </div>

                {/* Grilla de tarjetas de eventos o mensaje vacío si no hay resultados. */}
                {eventList.length > 0 ? (
                    // Grilla responsiva de 1 a 3 columnas.
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Iteramos sobre los eventos de la página actual. */}
                        {eventList.map((event) => (
                            // Tarjeta individual del partido.
                            <article
                                key={event.id}
                                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col hover:border-slate-700 transition"
                            >
                                {/* Contenedor de imagen del evento con relación de aspecto fija. */}
                                <div className="h-44 bg-slate-800 relative overflow-hidden">
                                    {/* Si el evento tiene imagen, la mostramos; si no, mostramos un fondo placeholder. */}
                                    {event.image ? (
                                        <img
                                            src={event.image}
                                            alt={event.title}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs font-medium">
                                            Sin imagen cargada
                                        </div>
                                    )}

                                    {/* Etiqueta flotante con el nombre de la categoría. */}
                                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/85 text-emerald-400 text-xs font-semibold border border-slate-800">
                                        {event.category?.name ?? 'Sin categoría'}
                                    </span>
                                </div>

                                {/* Cuerpo informativo de la tarjeta. */}
                                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                                    {/* Datos principales del partido. */}
                                    <div>
                                        {/* Fecha y hora del encuentro. */}
                                        <p className="text-xs font-medium text-emerald-400 mb-1">
                                            {event.date} {event.time ? `· ${event.time}` : ''}
                                        </p>
                                        {/* Título del partido. */}
                                        <h2 className="text-lg font-bold text-white leading-snug">
                                            {event.title}
                                        </h2>
                                        {/* Ubicación o cancha donde se juega. */}
                                        <p className="text-sm text-slate-400 mt-1">
                                            {event.location}
                                        </p>
                                    </div>

                                    {/* Pie de la tarjeta con precio y enlace al detalle. */}
                                    <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                                        {/* Valor de entrada formateado. */}
                                        <span className="text-sm font-bold text-slate-200">
                                            {formatPrice(event.price, event.price_note)}
                                        </span>

                                        {/* Enlace hacia la vista de detalle del partido. */}
                                        <Link
                                            href={`/eventos/${event.id}`}
                                            className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition shrink-0"
                                        >
                                            Ver detalle
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    // Estado vacío cuando los filtros no arrojan coincidencias.
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center">
                        {/* Título del estado vacío. */}
                        <p className="text-lg font-semibold text-white">
                            No se encontraron partidos con esos filtros
                        </p>
                        {/* Texto orientativo para el usuario. */}
                        <p className="text-sm text-slate-400 mt-1">
                            Probá cambiar el término de búsqueda o restablecer las categorías.
                        </p>
                        {/* Botón para limpiar los filtros activos. */}
                        <button
                            type="button"
                            onClick={handleResetFilters}
                            className="mt-4 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-semibold transition cursor-pointer"
                        >
                            Limpiar filtros
                        </button>
                    </div>
                )}

                {/* Controles de paginación provenientes de Laravel (events.links). */}
                {paginationLinks.length > 3 && (
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800 pt-6">
                        {/* Resumen del rango de resultados mostrados. */}
                        <p className="text-xs sm:text-sm text-slate-400">
                            Mostrando <strong className="text-slate-200">{events.from ?? 0}</strong> a{' '}
                            <strong className="text-slate-200">{events.to ?? 0}</strong> de{' '}
                            <strong className="text-slate-200">{events.total ?? 0}</strong> partidos
                        </p>

                        {/* Botones de páginas generados por Laravel LengthAwarePaginator. */}
                        <div className="flex flex-wrap items-center gap-1.5">
                            {/* Recorremos cada enlace de paginación. */}
                            {paginationLinks.map((link, index) => {
                                // Si link.url es null (ej. "Anterior" en página 1), renderizamos un span deshabilitado.
                                if (!link.url) {
                                    return (
                                        <span
                                            key={index}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                            className="px-3 py-1.5 rounded-lg bg-slate-900/50 border border-slate-800/60 text-slate-600 text-xs font-medium cursor-not-allowed"
                                        />
                                    );
                                }

                                // Si tiene URL válida, renderizamos un <Link> de Inertia para navegar sin recargar.
                                return (
                                    <Link
                                        key={index}
                                        href={link.url}
                                        preserveScroll
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                        className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
                                            link.active
                                                ? 'bg-emerald-500 border-emerald-500 text-slate-950'
                                                : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                                        }`}
                                    />
                                );
                            })}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}