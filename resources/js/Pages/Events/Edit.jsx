// Importamos useState para la vista previa cuando se elige una imagen nueva.
import { useState } from 'react';
// Importamos Head, Link y useForm desde Inertia.
import { Head, Link, useForm } from '@inertiajs/react';

// Definimos la vista Edit recibiendo event (partido a editar) y categories.
export default function Edit({ event, categories = [] }) {
    // Estado local para previsualizar una nueva imagen si el usuario decide reemplazar la actual.
    const [previewUrl, setPreviewUrl] = useState(null);

    // Inicializamos useForm precargando los valores actuales del partido.
    const { data, setData, post, processing, errors } = useForm({
        // Spoofing de método HTTP para que Laravel trate el POST con archivo como PUT.
        _method: 'put',
        // Título actual del partido.
        title: event.title ?? '',
        // Descripción actual del partido.
        description: event.description ?? '',
        // ID de categoría actual.
        category_id: event.category_id ?? '',
        // Fecha actual del partido.
        date: event.date ?? '',
        // Hora actual (si existe).
        time: event.time ?? '',
        // Ubicación actual.
        location: event.location ?? '',
        // Precio actual.
        price: event.price ?? '0',
        // Nota de precio actual.
        price_note: event.price_note ?? '',
        // Nueva imagen opcional (null mientras no se seleccione un archivo nuevo).
        image: null,
    });

    // Maneja la selección de una nueva imagen y actualiza su vista previa.
    const handleImageChange = (e) => {
        // Obtenemos el archivo seleccionado.
        const file = e.target.files[0] ?? null;
        // Guardamos el archivo en el estado de useForm.
        setData('image', file);

        // Si hay archivo nuevo, generamos URL temporal para previsualizarlo.
        if (file) {
            setPreviewUrl(URL.createObjectURL(file));
        } else {
            // Si no hay archivo, limpiamos la vista previa nueva.
            setPreviewUrl(null);
        }
    };

    // Envía los cambios del formulario mediante POST con _method: 'put'.
    const handleSubmit = (e) => {
        // Prevenimos la recarga de página.
        e.preventDefault();
        // Enviamos a /eventos/{id} para que EventController@update valide y guarde.
        post(`/eventos/${event.id}`);
    };

    // Retornamos el JSX del formulario de edición.
    return (
        // Contenedor principal oscuro a pantalla completa.
        <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8">
            {/* Título dinámico de la pestaña del navegador. */}
            <Head title={`Editar: ${event.title} - Ascenso Neuquino`} />

            {/* Contenedor centrado del formulario. */}
            <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
                {/* Encabezado con título y enlace de regreso. */}
                <div className="flex items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Editar partido</h1>
                        <p className="text-sm text-slate-400 mt-1">
                            Modificá los datos del encuentro y guardá los cambios.
                        </p>
                    </div>
                    <Link
                        href="/dashboard"
                        className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium transition"
                    >
                        Volver
                    </Link>
                </div>

                {/* Bloque de resumen si Laravel devuelve errores de validación. */}
                {Object.keys(errors).length > 0 && (
                    <div className="mb-6 bg-rose-500/15 border border-rose-500/40 text-rose-200 rounded-xl p-4 text-sm">
                        <p className="font-semibold mb-1">Revisá los campos con error:</p>
                        <ul className="list-disc list-inside space-y-0.5 text-rose-300">
                            {/* Listamos cada mensaje de error. */}
                            {Object.entries(errors).map(([field, message]) => (
                                <li key={field}>{message}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Formulario de edición. */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Campo Título. */}
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-slate-300 mb-1.5">
                            Título del partido *
                        </label>
                        <input
                            id="title"
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                        />
                        {errors.title && (
                            <p className="text-rose-400 text-xs mt-1.5">{errors.title}</p>
                        )}
                    </div>

                    {/* Campo Categoría. */}
                    <div>
                        <label htmlFor="category_id" className="block text-sm font-medium text-slate-300 mb-1.5">
                            Categoría / Torneo *
                        </label>
                        <select
                            id="category_id"
                            value={data.category_id}
                            onChange={(e) => setData('category_id', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                        >
                            <option value="">Seleccioná una categoría</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        {errors.category_id && (
                            <p className="text-rose-400 text-xs mt-1.5">{errors.category_id}</p>
                        )}
                    </div>

                    {/* Fila doble: Fecha y Hora. */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Campo Fecha. */}
                        <div>
                            <label htmlFor="date" className="block text-sm font-medium text-slate-300 mb-1.5">
                                Fecha *
                            </label>
                            <input
                                id="date"
                                type="date"
                                value={data.date}
                                onChange={(e) => setData('date', e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                            />
                            {errors.date && (
                                <p className="text-rose-400 text-xs mt-1.5">{errors.date}</p>
                            )}
                        </div>

                        {/* Campo Hora. */}
                        <div>
                            <label htmlFor="time" className="block text-sm font-medium text-slate-300 mb-1.5">
                                Hora (opcional)
                            </label>
                            <input
                                id="time"
                                type="text"
                                value={data.time}
                                onChange={(e) => setData('time', e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                            />
                            {errors.time && (
                                <p className="text-rose-400 text-xs mt-1.5">{errors.time}</p>
                            )}
                        </div>
                    </div>

                    {/* Campo Ubicación. */}
                    <div>
                        <label htmlFor="location" className="block text-sm font-medium text-slate-300 mb-1.5">
                            Cancha o ubicación *
                        </label>
                        <input
                            id="location"
                            type="text"
                            value={data.location}
                            onChange={(e) => setData('location', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                        />
                        {errors.location && (
                            <p className="text-rose-400 text-xs mt-1.5">{errors.location}</p>
                        )}
                    </div>

                    {/* Fila doble: Precio y Nota de precio. */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Campo Precio. */}
                        <div>
                            <label htmlFor="price" className="block text-sm font-medium text-slate-300 mb-1.5">
                                Precio de entrada ($) *
                            </label>
                            <input
                                id="price"
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.price}
                                onChange={(e) => setData('price', e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                            />
                            {errors.price && (
                                <p className="text-rose-400 text-xs mt-1.5">{errors.price}</p>
                            )}
                        </div>

                        {/* Campo Nota de precio. */}
                        <div>
                            <label htmlFor="price_note" className="block text-sm font-medium text-slate-300 mb-1.5">
                                Aclaración de entrada (opcional)
                            </label>
                            <input
                                id="price_note"
                                type="text"
                                value={data.price_note}
                                onChange={(e) => setData('price_note', e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                            />
                            {errors.price_note && (
                                <p className="text-rose-400 text-xs mt-1.5">{errors.price_note}</p>
                            )}
                        </div>
                    </div>

                    {/* Campo Descripción. */}
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-1.5">
                            Descripción *
                        </label>
                        <textarea
                            id="description"
                            rows="4"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                        />
                        {errors.description && (
                            <p className="text-rose-400 text-xs mt-1.5">{errors.description}</p>
                        )}
                    </div>

                    {/* Campo Imagen opcional para reemplazar la actual. */}
                    <div>
                        <label htmlFor="image" className="block text-sm font-medium text-slate-300 mb-1.5">
                            Cambiar imagen (opcional · JPG, PNG, WEBP · máx. 2 MB)
                        </label>
                        <input
                            id="image"
                            type="file"
                            accept=".jpg,.jpeg,.png,.webp,image/*"
                            onChange={handleImageChange}
                            className="w-full text-sm text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-emerald-500 file:text-slate-950 hover:file:bg-emerald-400 cursor-pointer"
                        />
                        {errors.image && (
                            <p className="text-rose-400 text-xs mt-1.5">{errors.image}</p>
                        )}

                        {/* Mostramos vista previa nueva si se eligió archivo, o la imagen actual guardada. */}
                        <div className="mt-3">
                            <p className="text-xs text-slate-400 mb-1">
                                {previewUrl ? 'Nueva imagen seleccionada:' : 'Imagen actual:'}
                            </p>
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

                    {/* Botones de guardar cambios y cancelar. */}
                    <div className="pt-4 flex items-center justify-end gap-3">
                        <Link
                            href="/dashboard"
                            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-medium transition"
                        >
                            Cancelar
                        </Link>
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