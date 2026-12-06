// Importa useState para manejar la vista previa local cuando se elige una imagen nueva.
import { useState } from 'react';
// Importa Head, Link y useForm desde Inertia.js para título, navegación y formularios.
import { Head, Link, useForm } from '@inertiajs/react';

// Define y exporta el componente Edit recibiendo el evento actual y las categorías disponibles.
export default function Edit({ event, categories = [] }) {
    // Crea el estado previewUrl para mostrar una vista previa temporal de la imagen nueva.
    const [previewUrl, setPreviewUrl] = useState(null);

    // Inicializa useForm precargando los datos actuales del partido y _method: 'put'.
    const { data, setData, post, processing, errors } = useForm({
        // Indica a Laravel que trate este POST con multipart/form-data como una petición PUT.
        _method: 'put',
        // Precarga el título actual del evento o cadena vacía si no existe.
        title: event.title ?? '',
        // Precarga la descripción actual del evento o cadena vacía.
        description: event.description ?? '',
        // Precarga el ID de categoría actual o cadena vacía.
        category_id: event.category_id ?? '',
        // Precarga la fecha actual del evento o cadena vacía.
        date: event.date ?? '',
        // Precarga la hora actual del evento o cadena vacía.
        time: event.time ?? '',
        // Precarga la ubicación o cancha actual o cadena vacía.
        location: event.location ?? '',
        // Precarga el precio actual o '0' por defecto.
        price: event.price ?? '0',
        // Precarga la nota aclaratoria del precio o cadena vacía.
        price_note: event.price_note ?? '',
        // Inicializa image en null porque cambiar la foto al editar es opcional.
        image: null,
    });

    // Maneja el cambio del input de archivo y genera la vista previa si corresponde.
    const handleImageChange = (e) => {
        // Toma el primer archivo seleccionado por el usuario o null si canceló.
        const file = e.target.files[0] ?? null;
        // Guarda el archivo en el estado image de useForm.
        setData('image', file);

        // Si se seleccionó un archivo, crea una URL temporal en memoria para previsualizarlo.
        if (file) {
            setPreviewUrl(URL.createObjectURL(file));
        } else {
            // Si no hay archivo, limpia la vista previa nueva.
            setPreviewUrl(null);
        }
    };

    // Maneja el envío del formulario de edición.
    const handleSubmit = (e) => {
        // Evita la recarga tradicional del navegador al enviar el formulario.
        e.preventDefault();
        // Envía los datos mediante POST (con _method: 'put') hacia /eventos/{id}.
        post(`/eventos/${event.id}`);
    };

    // Retorna la estructura JSX de la vista de edición.
    return (
        // Contenedor principal a pantalla completa con fondo oscuro.
        <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8">
            {/* Define el título de la pestaña del navegador con el nombre del partido. */}
            <Head title={`Editar: ${event.title} - Ascenso Neuquino`} />

            {/* Caja centrada que contiene el encabezado y el formulario. */}
            <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
                {/* Encabezado superior con título de la pantalla y botón Volver. */}
                <div className="flex items-center justify-between gap-4 mb-6">
                    {/* Bloque con título y subtítulo explicativo. */}
                    <div>
                        {/* Título principal de la página de edición. */}
                        <h1 className="text-2xl font-bold text-white">Editar partido</h1>
                        {/* Subtítulo informativo para el usuario. */}
                        <p className="text-sm text-slate-400 mt-1">
                            Modificá los datos del encuentro y guardá los cambios.
                        </p>
                    </div>
                    {/* Enlace de Inertia para regresar al dashboard. */}
                    <Link
                        href="/dashboard"
                        className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium transition"
                    >
                        Volver
                    </Link>
                </div>

                {/* Muestra un resumen de errores si el backend rechaza la validación. */}
                {Object.keys(errors).length > 0 && (
                    <div className="mb-6 bg-rose-500/15 border border-rose-500/40 text-rose-200 rounded-xl p-4 text-sm">
                        {/* Encabezado del aviso de errores. */}
                        <p className="font-semibold mb-1">Revisá los campos con error:</p>
                        {/* Lista con cada error devuelto por Laravel. */}
                        <ul className="list-disc list-inside space-y-0.5 text-rose-300">
                            {/* Recorre los pares [campo, mensaje] y renderiza un ítem por cada uno. */}
                            {Object.entries(errors).map(([field, message]) => (
                                <li key={field}>{message}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Formulario controlado por useForm y handleSubmit. */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Grupo del campo Título. */}
                    <div>
                        {/* Etiqueta asociada al input title. */}
                        <label htmlFor="title" className="block text-sm font-medium text-slate-300 mb-1.5">
                            Título del partido *
                        </label>
                        {/* Input de texto para el título del partido. */}
                        <input
                            id="title"
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                        />
                        {/* Muestra el error de validación de title si existe. */}
                        {errors.title && (
                            <p className="text-rose-400 text-xs mt-1.5">{errors.title}</p>
                        )}
                    </div>

                    {/* Grupo del campo Categoría. */}
                    <div>
                        {/* Etiqueta asociada al select de categoría. */}
                        <label htmlFor="category_id" className="block text-sm font-medium text-slate-300 mb-1.5">
                            Categoría / Torneo *
                        </label>
                        {/* Selector desplegable con todas las categorías recibidas. */}
                        <select
                            id="category_id"
                            value={data.category_id}
                            onChange={(e) => setData('category_id', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                        >
                            {/* Opción inicial vacía. */}
                            <option value="">Seleccioná una categoría</option>
                            {/* Mapea cada categoría a una opción del select. */}
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        {/* Muestra el error de validación de category_id si existe. */}
                        {errors.category_id && (
                            <p className="text-rose-400 text-xs mt-1.5">{errors.category_id}</p>
                        )}
                    </div>

                    {/* Fila de dos columnas para Fecha y Hora. */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Grupo del campo Fecha. */}
                        <div>
                            {/* Etiqueta asociada al input date. */}
                            <label htmlFor="date" className="block text-sm font-medium text-slate-300 mb-1.5">
                                Fecha *
                            </label>
                            {/* Input de fecha nativo del navegador. */}
                            <input
                                id="date"
                                type="date"
                                value={data.date}
                                onChange={(e) => setData('date', e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                            />
                            {/* Muestra el error de validación de date si existe. */}
                            {errors.date && (
                                <p className="text-rose-400 text-xs mt-1.5">{errors.date}</p>
                            )}
                        </div>

                        {/* Grupo del campo Hora. */}
                        <div>
                            {/* Etiqueta asociada al input time (texto de hora). */}
                            <label htmlFor="time" className="block text-sm font-medium text-slate-300 mb-1.5">
                                Hora (opcional)
                            </label>
                            {/* Input de texto para ingresar o editar el horario. */}
                            <input
                                id="time"
                                type="text"
                                value={data.time}
                                onChange={(e) => setData('time', e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                            />
                            {/* Muestra el error de validación de time si existe. */}
                            {errors.time && (
                                <p className="text-rose-400 text-xs mt-1.5">{errors.time}</p>
                            )}
                        </div>
                    </div>

                    {/* Grupo del campo Ubicación. */}
                    <div>
                        {/* Etiqueta asociada al input location. */}
                        <label htmlFor="location" className="block text-sm font-medium text-slate-300 mb-1.5">
                            Cancha o ubicación *
                        </label>
                        {/* Input de texto para la cancha o lugar del partido. */}
                        <input
                            id="location"
                            type="text"
                            value={data.location}
                            onChange={(e) => setData('location', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                        />
                        {/* Muestra el error de validación de location si existe. */}
                        {errors.location && (
                            <p className="text-rose-400 text-xs mt-1.5">{errors.location}</p>
                        )}
                    </div>

                    {/* Fila de dos columnas para Precio y Nota de precio. */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Grupo del campo Precio. */}
                        <div>
                            {/* Etiqueta asociada al input price. */}
                            <label htmlFor="price" className="block text-sm font-medium text-slate-300 mb-1.5">
                                Precio de entrada ($) *
                            </label>
                            {/* Input numérico para el precio de entrada. */}
                            <input
                                id="price"
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.price}
                                onChange={(e) => setData('price', e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                            />
                            {/* Muestra el error de validación de price si existe. */}
                            {errors.price && (
                                <p className="text-rose-400 text-xs mt-1.5">{errors.price}</p>
                            )}
                        </div>

                        {/* Grupo del campo Nota de precio. */}
                        <div>
                            {/* Etiqueta asociada al input price_note. */}
                            <label htmlFor="price_note" className="block text-sm font-medium text-slate-300 mb-1.5">
                                Aclaración de entrada (opcional)
                            </label>
                            {/* Input de texto para aclaraciones sobre el precio. */}
                            <input
                                id="price_note"
                                type="text"
                                value={data.price_note}
                                onChange={(e) => setData('price_note', e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                            />
                            {/* Muestra el error de validación de price_note si existe. */}
                            {errors.price_note && (
                                <p className="text-rose-400 text-xs mt-1.5">{errors.price_note}</p>
                            )}
                        </div>
                    </div>

                    {/* Grupo del campo Descripción. */}
                    <div>
                        {/* Etiqueta asociada al textarea description. */}
                        <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-1.5">
                            Descripción *
                        </label>
                        {/* Área de texto multilínea para los detalles del evento. */}
                        <textarea
                            id="description"
                            rows="4"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                        />
                        {/* Muestra el error de validación de description si existe. */}
                        {errors.description && (
                            <p className="text-rose-400 text-xs mt-1.5">{errors.description}</p>
                        )}
                    </div>

                    {/* Grupo del campo Imagen opcional para reemplazar la existente. */}
                    <div>
                        {/* Etiqueta indicando formatos permitidos y tamaño máximo. */}
                        <label htmlFor="image" className="block text-sm font-medium text-slate-300 mb-1.5">
                            Cambiar imagen (opcional · JPG, PNG, WEBP · máx. 2 MB)
                        </label>
                        {/* Input de tipo file restringido a JPG, PNG y WEBP. */}
                        <input
                            id="image"
                            type="file"
                            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                            onChange={handleImageChange}
                            className="w-full text-sm text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-emerald-500 file:text-slate-950 hover:file:bg-emerald-400 cursor-pointer"
                        />
                        {/* Muestra el error de validación de image si existe. */}
                        {errors.image && (
                            <p className="text-rose-400 text-xs mt-1.5">{errors.image}</p>
                        )}

                        {/* Contenedor que muestra la vista previa nueva o la imagen actual. */}
                        <div className="mt-3">
                            {/* Texto descriptivo según si hay vista previa nueva o imagen actual. */}
                            <p className="text-xs text-slate-400 mb-1">
                                {previewUrl ? 'Nueva imagen seleccionada:' : 'Imagen actual:'}
                            </p>
                            {/* Renderiza previewUrl si se eligió archivo, sino event.image, sino un aviso. */}
                            {previewUrl ? (
                                <img
                                    src={previewUrl}
                                    alt="Nueva vista previa"
                                    className="h-40 w-auto rounded-xl object-cover border border-slate-800"
                                />
                            ) : event.image ? (
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="h-40 w-auto rounded-xl object-cover border border-slate-800"
                                />
                            ) : (
                                <span className="text-xs text-slate-500">Sin imagen</span>
                            )}
                        </div>
                    </div>

                    {/* Fila inferior con botones Cancelar y Guardar cambios. */}
                    <div className="pt-4 flex items-center justify-end gap-3">
                        {/* Botón para cancelar y volver al dashboard. */}
                        <Link
                            href="/dashboard"
                            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-medium transition"
                        >
                            Cancelar
                        </Link>
                        {/* Botón submit deshabilitado mientras se envía la petición. */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold cursor-pointer disabled:opacity-50 transition"
                        >
                            {processing ? 'Actualizando...' : 'Guardar cambios'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
