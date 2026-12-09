import { Head, Link, router, useForm, usePage } from '@inertiajs/react'; // Importa hooks y componentes de Inertia para navegación, formularios y props compartidas[cite: 1].

export default function Dashboard({ events, categories = [] }) { // Define el componente Dashboard recibiendo events paginados y categories desde DashboardController[cite: 1].
    const { auth, flash } = usePage().props; // Obtiene auth (con roles y permisos) y flash (mensajes de éxito) desde HandleInertiaRequests[cite: 1].
    const { post, processing } = useForm(); // Inicializa useForm para enviar la petición POST de cierre de sesión a /logout[cite: 1].

    const user = auth?.user; // Extrae el usuario autenticado actual.
    const permissions = user?.permissions ?? []; // Obtiene la lista de permisos del usuario o un arreglo vacío si no hay sesión.

    const eventList = events?.data ?? []; // Extrae el arreglo de eventos de la página actual desde el paginador de Laravel[cite: 1].
    const paginationLinks = events?.links ?? []; // Extrae los enlaces de paginación generados por Laravel[cite: 1].

    const canEditEvent = (event) => { // Evalúa si el usuario autenticado puede editar un evento específico.
        if (!user || !event) return false; // Devuelve false si falta usuario o evento.
        if (permissions.includes('events.update.any')) return true; // Permite editar cualquier evento si posee el permiso global (Administrador).
        return permissions.includes('events.manage.own') && event.user_id === user.id; // Permite editar solo si gestiona propios y es el dueño.
    }; // Cierra canEditEvent.

    const canDeleteEvent = (event) => { // Evalúa si el usuario autenticado puede eliminar un evento específico.
        if (!user || !event) return false; // Devuelve false si falta usuario o evento.
        if (permissions.includes('events.delete.any')) return true; // Permite eliminar cualquier evento si posee el permiso global (Administrador).
        return permissions.includes('events.manage.own') && event.user_id === user.id; // Permite eliminar solo si gestiona propios y es el dueño.
    }; // Cierra canDeleteEvent.

    const handleLogout = (e) => { // Maneja el envío del formulario para cerrar la sesión actual[cite: 1].
        e.preventDefault(); // Evita la recarga completa del navegador[cite: 1].
        post('/logout'); // Envía POST a /logout para invalidar la sesión en el backend[cite: 1].
    }; // Cierra handleLogout.

    const handleDelete = (event) => { // Maneja la eliminación de un evento previa confirmación del usuario[cite: 1].
        const confirmed = window.confirm( // Pide confirmación explícita antes de borrar el registro[cite: 1].
            `¿Seguro que querés eliminar el partido "${event.title}"? Esta acción no se puede deshacer.` // Mensaje de confirmación con el título del evento[cite: 1].
        ); // Cierra window.confirm.
        if (!confirmed) { // Si el usuario cancela, no enviamos ninguna petición[cite: 1].
            return; // Sale de handleDelete sin borrar.
        } // Cierra condicional de cancelación.

        router.delete(`/eventos/${event.id}`, { // Envía la petición DELETE a /eventos/{id} conservando la posición del scroll[cite: 1].
            preserveScroll: true, // Mantiene el scroll actual de la pantalla tras eliminar[cite: 1].
        }); // Cierra router.delete.
    }; // Cierra handleDelete.

    const formatPrice = (price) => { // Formatea el precio para mostrar "Entrada libre" en 0 o el monto en pesos[cite: 1].
        const numeric = Number(price ?? 0); // Convierte el valor a número[cite: 1].
        if (numeric === 0) { // Si es 0, devolvemos "Entrada libre"[cite: 1].
            return 'Entrada libre'; // Retorna etiqueta de entrada libre[cite: 1].
        } // Cierra condicional de precio 0.
        return `$${numeric.toLocaleString('es-AR')}`; // Devuelve el monto formateado en formato regional argentino[cite: 1].
    }; // Cierra formatPrice.

    return ( // Retorna la estructura JSX del Dashboard privado[cite: 1].
        <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8"> {/* Contenedor principal de pantalla completa con fondo oscuro[cite: 1] */}
            <Head title="Dashboard - Ascenso Neuquino" /> {/* Define el título de la pestaña del navegador[cite: 1] */}

            <div className="max-w-6xl mx-auto space-y-6"> {/* Contenedor centrado con ancho máximo[cite: 1] */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"> {/* Tarjeta superior con información de sesión y botones de acción[cite: 1] */}
                    <div> {/* Bloque izquierdo: título del panel y datos del usuario autenticado[cite: 1] */}
                        <h1 className="text-2xl font-bold text-emerald-400">Panel privado</h1> {/* Título principal del panel privado[cite: 1] */}
                        <p className="text-sm text-slate-400 mt-1"> {/* Muestra nombre, correo y rol del usuario autenticado[cite: 1] */}
                            Sesión iniciada como:{' '} {/* Etiqueta de sesión activa[cite: 1] */}
                            <span className="text-white font-semibold"> {/* Resalta los datos del usuario[cite: 1] */}
                                {user ? `${user.name} (${user.email})` : 'Invitado'} {/* Muestra nombre y email o Invitado si no hay sesión[cite: 1] */}
                            </span> {/* Cierra span del usuario */}
                        </p> {/* Cierra párrafo de sesión */}
                    </div> {/* Cierra bloque izquierdo */}

                    <div className="flex flex-wrap items-center gap-3"> {/* Bloque derecho: ir a eventos públicos, crear nuevo partido y cerrar sesión[cite: 1] */}
                        <Link // Enlace al listado público de partidos[cite: 1].
                            href="/" // Ruta del listado público[cite: 1].
                            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium transition" // Estilos del enlace a inicio[cite: 1].
                        >
                            Ver eventos {/* Texto del enlace a eventos públicos[cite: 1] */}
                        </Link> {/* Cierra Link a / */}

                        <Link // Botón principal para ir al formulario de creación de evento[cite: 1].
                            href="/eventos/crear" // Ruta de creación de evento[cite: 1].
                            className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold transition" // Estilos del botón crear[cite: 1].
                        >
                            + Nuevo partido {/* Texto del botón de crear partido[cite: 1] */}
                        </Link> {/* Cierra Link de crear */}

                        <form onSubmit={handleLogout}> {/* Formulario que dispara el cierre de sesión mediante POST[cite: 1] */}
                            <button // Botón deshabilitado mientras processing sea verdadero[cite: 1].
                                type="submit" // Envía el formulario de logout[cite: 1].
                                disabled={processing} // Evita doble clic durante el cierre de sesión[cite: 1].
                                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-sm font-medium cursor-pointer disabled:opacity-50 transition" // Estilos del botón cerrar sesión[cite: 1].
                            >
                                {processing ? 'Cerrando...' : 'Cerrar sesión'} {/* Texto dinámico según estado processing[cite: 1] */}
                            </button> {/* Cierra botón de logout */}
                        </form> {/* Cierra formulario de logout */}
                    </div> {/* Cierra bloque derecho */}
                </div> {/* Cierra tarjeta superior */}

                {flash?.success && ( // Mensaje flash de éxito enviado desde el controlador tras crear, editar o eliminar[cite: 1].
                    <div className="bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 px-4 py-3 rounded-xl text-sm font-medium"> {/* Caja del mensaje flash[cite: 1] */}
                        {flash.success} {/* Renderiza el texto del mensaje flash[cite: 1] */}
                    </div> // Cierra caja flash.
                )} {/* Cierra condicional de flash.success */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4"> {/* Resumen rápido de cantidad de partidos y categorías cargadas[cite: 1] */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5"> {/* Tarjeta con el total de partidos en el paginador[cite: 1] */}
                        <span className="text-xs uppercase tracking-wider text-slate-400"> {/* Etiqueta superior de partidos[cite: 1] */}
                            Partidos registrados {/* Texto de la métrica de partidos[cite: 1] */}
                        </span> {/* Cierra span de etiqueta */}
                        <p className="text-3xl font-black text-white mt-1"> {/* Número total de partidos[cite: 1] */}
                            {events?.total ?? eventList.length} {/* Muestra total paginado o longitud de eventList[cite: 1] */}
                        </p> {/* Cierra número de partidos */}
                    </div> {/* Cierra tarjeta de partidos */}

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5"> {/* Tarjeta con la cantidad de categorías disponibles en la base de datos[cite: 1] */}
                        <span className="text-xs uppercase tracking-wider text-slate-400"> {/* Etiqueta superior de categorías[cite: 1] */}
                            Categorías activas {/* Texto de la métrica de categorías[cite: 1] */}
                        </span> {/* Cierra span de etiqueta */}
                        <p className="text-3xl font-black text-emerald-400 mt-1"> {/* Número de categorías[cite: 1] */}
                            {categories.length} {/* Muestra cantidad de categorías recibidas[cite: 1] */}
                        </p> {/* Cierra número de categorías */}
                    </div> {/* Cierra tarjeta de categorías */}
                </div> {/* Cierra grilla de métricas */}

                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden"> {/* Tabla de gestión de eventos (CRUD)[cite: 1] */}
                    <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between"> {/* Encabezado de la sección de tabla[cite: 1] */}
                        <h2 className="text-lg font-bold text-white">Gestión de partidos</h2> {/* Título de la tabla[cite: 1] */}
                        <span className="text-xs text-slate-400"> {/* Indicador de página actual y total[cite: 1] */}
                            Página {events?.current_page ?? 1} de {events?.last_page ?? 1} {/* Muestra numeración de páginas[cite: 1] */}
                        </span> {/* Cierra indicador de página */}
                    </div> {/* Cierra encabezado de tabla */}

                    {eventList.length > 0 ? ( // Si hay partidos en la página actual, renderizamos la tabla; si no, mensaje vacío[cite: 1].
                        <div className="overflow-x-auto"> {/* Contenedor con scroll horizontal en pantallas pequeñas[cite: 1] */}
                            <table className="w-full text-left border-collapse text-sm"> {/* Tabla con ancho completo y filas separadas[cite: 1] */}
                                <thead> {/* Cabecera de columnas[cite: 1] */}
                                    <tr className="border-b border-slate-800 text-xs uppercase text-slate-400 bg-slate-950/50"> {/* Fila de títulos de columnas[cite: 1] */}
                                        <th className="py-3 px-4">Partido</th> {/* Columna de título e imagen[cite: 1] */}
                                        <th className="py-3 px-4">Categoría</th> {/* Columna de categoría[cite: 1] */}
                                        <th className="py-3 px-4">Fecha</th> {/* Columna de fecha y hora[cite: 1] */}
                                        <th className="py-3 px-4">Cancha</th> {/* Columna de ubicación[cite: 1] */}
                                        <th className="py-3 px-4">Precio</th> {/* Columna de precio[cite: 1] */}
                                        <th className="py-3 px-4 text-right">Acciones</th> {/* Columna de botones de acción[cite: 1] */}
                                    </tr> {/* Cierra fila de cabecera */}
                                </thead> {/* Cierra thead */}

                                <tbody className="divide-y divide-slate-800"> {/* Cuerpo con las filas de eventos[cite: 1] */}
                                    {eventList.map((event) => { // Iteramos cada partido del arreglo paginado[cite: 1].
                                        const allowEdit = canEditEvent(event); // Calcula si se muestra Editar para esta fila.
                                        const allowDelete = canDeleteEvent(event); // Calcula si se muestra Eliminar para esta fila.

                                        return ( // Retorna la fila correspondiente a este evento.
                                            <tr key={event.id} className="hover:bg-slate-800/40 transition"> {/* Fila individual por evento[cite: 1] */}
                                                <td className="py-3.5 px-4"> {/* Columna miniatura + título del evento[cite: 1] */}
                                                    <div className="flex items-center gap-3"> {/* Alinea miniatura y título[cite: 1] */}
                                                        {event.image && ( // Miniatura si existe imagen[cite: 1].
                                                            <img // Renderiza imagen del evento[cite: 1].
                                                                src={event.image} // Ruta pública de la imagen[cite: 1].
                                                                alt={event.title} // Texto alternativo accesible[cite: 1].
                                                                className="w-12 h-10 rounded-lg object-cover border border-slate-700 shrink-0" // Estilos de miniatura[cite: 1].
                                                            /> // Cierra img.
                                                        )} {/* Cierra condicional de imagen */}
                                                        <span className="font-semibold text-white"> {/* Título del partido[cite: 1] */}
                                                            {event.title} {/* Nombre del partido[cite: 1] */}
                                                        </span> {/* Cierra span de título */}
                                                    </div> {/* Cierra flex de título e imagen */}
                                                </td> {/* Cierra celda de partido */}

                                                <td className="py-3.5 px-4 text-emerald-400 font-medium"> {/* Columna categoría obtenida de la relación Eloquent[cite: 1] */}
                                                    {event.category?.name ?? 'Sin categoría'} {/* Muestra nombre de categoría o respaldo[cite: 1] */}
                                                </td> {/* Cierra celda de categoría */}

                                                <td className="py-3.5 px-4 text-slate-300 whitespace-nowrap"> {/* Columna fecha y hora opcional[cite: 1] */}
                                                    {event.date} {event.time ? `· ${event.time}` : ''} {/* Muestra fecha y hora si está definida[cite: 1] */}
                                                </td> {/* Cierra celda de fecha */}

                                                <td className="py-3.5 px-4 text-slate-300"> {/* Columna ubicación/cancha[cite: 1] */}
                                                    {event.location} {/* Nombre o dirección de la cancha[cite: 1] */}
                                                </td> {/* Cierra celda de cancha */}

                                                <td className="py-3.5 px-4 text-slate-200 font-semibold whitespace-nowrap"> {/* Columna precio formateado[cite: 1] */}
                                                    {formatPrice(event.price)} {/* Muestra Entrada libre o monto en ARS[cite: 1] */}
                                                </td> {/* Cierra celda de precio */}

                                                <td className="py-3.5 px-4 text-right whitespace-nowrap"> {/* Columna de acciones: Ver, Editar y Eliminar según permisos[cite: 1] */}
                                                    <div className="inline-flex items-center gap-2"> {/* Agrupa botones disponibles en la fila[cite: 1] */}
                                                        <Link // Enlace al detalle público del partido[cite: 1].
                                                            href={`/eventos/${event.id}`} // Ruta de detalle del partido[cite: 1].
                                                            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition" // Estilos del botón Ver[cite: 1].
                                                        >
                                                            Ver {/* Texto del botón Ver[cite: 1] */}
                                                        </Link> {/* Cierra Link Ver */}

                                                        {allowEdit && ( // Muestra Editar solo si el usuario tiene permiso global o es el dueño del evento.
                                                            <Link // Enlace al formulario de edición del partido[cite: 1].
                                                                href={`/eventos/${event.id}/editar`} // Ruta protegida por auth y EventPolicy@update.
                                                                className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-xs font-semibold transition" // Estilos del botón Editar[cite: 1].
                                                            >
                                                                Editar {/* Texto del botón Editar[cite: 1] */}
                                                            </Link> // Cierra Link Editar.
                                                        )} {/* Cierra condicional allowEdit */}

                                                        {allowDelete && ( // Muestra Eliminar solo si el usuario tiene permiso global o es el dueño del evento.
                                                            <button // Botón para eliminar el partido con confirmación[cite: 1].
                                                                type="button" // Evita envío de formulario accidental.
                                                                onClick={() => handleDelete(event)} // Dispara confirmación y eliminación del evento[cite: 1].
                                                                className="px-2.5 py-1 rounded-lg bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 text-xs font-semibold cursor-pointer transition" // Estilos del botón Eliminar[cite: 1].
                                                            >
                                                                Eliminar {/* Texto del botón Eliminar[cite: 1] */}
                                                            </button> // Cierra botón Eliminar.
                                                        )} {/* Cierra condicional allowDelete */}
                                                    </div> {/* Cierra contenedor de acciones */}
                                                </td> {/* Cierra celda de acciones */}
                                            </tr> // Cierra fila tr.
                                        ); // Cierra return de map.
                                    })} {/* Cierra eventList.map */}
                                </tbody> {/* Cierra tbody */}
                            </table> {/* Cierra table */}
                        </div> // Cierra contenedor con scroll.
                    ) : ( // Estado vacío cuando aún no hay partidos cargados[cite: 1].
                        <div className="p-10 text-center"> {/* Contenedor centrado del estado vacío[cite: 1] */}
                            <p className="text-slate-300 font-medium"> {/* Mensaje de ausencia de partidos[cite: 1] */}
                                Todavía no hay partidos cargados en este panel. {/* Texto del estado vacío[cite: 1] */}
                            </p> {/* Cierra párrafo de estado vacío */}
                            <Link // Enlace directo para crear el primer partido[cite: 1].
                                href="/eventos/crear" // Ruta de creación de evento[cite: 1].
                                className="inline-block mt-4 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold transition" // Estilos del botón crear inicial[cite: 1].
                            >
                                Cargar primer partido {/* Texto del botón crear inicial[cite: 1] */}
                            </Link> {/* Cierra Link de crear inicial */}
                        </div> // Cierra estado vacío.
                    )} {/* Cierra condicional eventList.length > 0 */}

                    {paginationLinks.length > 3 && ( // Controles de paginación si hay más de una página[cite: 1].
                        <div className="px-6 py-4 border-t border-slate-800 flex flex-wrap items-center justify-end gap-1.5"> {/* Barra inferior de paginación[cite: 1] */}
                            {paginationLinks.map((link, index) => { // Recorremos cada link de paginación[cite: 1].
                                if (!link.url) { // Si no tiene URL (ej. botón deshabilitado), mostramos span[cite: 1].
                                    return ( // Retorna botón deshabilitado.
                                        <span // Elemento no clickeable para link sin URL[cite: 1].
                                            key={index} // Clave por índice en la lista de enlaces[cite: 1].
                                            dangerouslySetInnerHTML={{ __html: link.label }} // Renderiza etiquetas HTML de Laravel como &laquo; o &raquo;[cite: 1].
                                            className="px-3 py-1.5 rounded-lg bg-slate-950/50 border border-slate-800 text-slate-600 text-xs" // Estilos de enlace deshabilitado[cite: 1].
                                        /> // Cierra span deshabilitado.
                                    ); // Cierra return de link sin URL.
                                } // Cierra condicional !link.url

                                return ( // Si tiene URL, renderizamos <Link> de Inertia[cite: 1].
                                    <Link // Enlace de navegación paginada con Inertia[cite: 1].
                                        key={index} // Clave por índice del enlace[cite: 1].
                                        href={link.url} // URL de la página destino[cite: 1].
                                        preserveScroll // Conserva la posición del scroll al cambiar de página[cite: 1].
                                        dangerouslySetInnerHTML={{ __html: link.label }} // Renderiza el número o flecha de paginación[cite: 1].
                                        className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${ // Clases base del botón de paginación[cite: 1].
                                            link.active // Resalta la página activa[cite: 1].
                                                ? 'bg-emerald-500 border-emerald-500 text-slate-950' // Estilos de página activa[cite: 1].
                                                : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800' // Estilos de página inactiva[cite: 1].
                                        }`} // Cierra template literal de className.
                                    /> // Cierra Link de paginación.
                                ); // Cierra return de link activo/inactivo.
                            })} {/* Cierra paginationLinks.map */}
                        </div> // Cierra barra de paginación.
                    )} {/* Cierra condicional paginationLinks.length > 3 */}
                </div> {/* Cierra tarjeta de tabla */}
            </div> {/* Cierra contenedor max-w-6xl */}
        </div> // Cierra contenedor raíz.
    ); // Cierra return de Dashboard.
} // Cierra función Dashboard.