// Importamos useState para la vista previa local de la imagen seleccionada.
import { useState } from 'react';
// Importamos Head, Link y useForm desde Inertia para manejar el formulario y los errores de validación.
import { Head, Link, useForm } from '@inertiajs/react';

// Definimos la vista Create recibiendo categories desde EventController@create.
export default function Create({ categories = [] }) {
    // Estado local para mostrar una vista previa de la imagen antes de subirla.
    const [previewUrl, setPreviewUrl] = useState(null);

    // Inicializamos useForm con todos los campos que espera EventController@store.
    const { data, setData, post, processing, errors } = useForm({
        // Título del partido.
        title: '',
        // Descripción detallada.
        description: '',
        // ID de categoría seleccionada (vacío inicialmente).
        category_id: '',
        // Fecha del encuentro (formato YYYY-MM-DD para input type="date").
        date: '',
        // Hora opcional (ej. "16:00 hs").
        time: '',
        // Cancha o ubicación.
        location: '',
        // Precio de entrada (0 por defecto para facilitar entradas gratuitas).
        price: '0',
        // Nota adicional del precio (opcional).
        price_note: '',
        // Archivo de imagen a subir.
        image: null,
    });

    // Maneja el cambio de archivo en el input type="file" y genera la vista previa.
    const handleImageChange = (e) => {
        // Tomamos el primer archivo seleccionado por el usuario.
        const file = e.target.files[0] ?? null;
        // Guardamos el archivo en el estado del formulario de Inertia.
        setData('image', file);

        // Si se seleccionó un archivo, creamos una URL temporal para previsualizarlo.
        if (file) {
            setPreviewUrl(URL.createObjectURL(file));
        } else {
            // Si se limpió la selección, quitamos la vista previa.
            setPreviewUrl(null);
        }
    };

    // Envía los datos del formulario mediante POST a /eventos (Inertia envía FormData automáticamente al haber File).
    const handleSubmit = (e) => {
        // Evitamos la recarga tradicional de la página.
        e.preventDefault();
        // Enviamos los datos a la ruta /eventos.
        post('/eventos');
    };

    // Retornamos el JSX del formulario de creación.
    return (
        // Contenedor principal oscuro a pantalla completa.
        <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8">
            {/* Título de la pestaña del navegador. */}
            <Head title="Crear partido - Ascenso Neuquino" />

            {/* Contenedor centrado para el formulario. */}
            <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
                {/* Encabezado con título y enlace para volver al Dashboard. */}
                <div className="flex items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Nuevo partido</h1>
                        <p className="text-sm text-slate-400 mt-1">
                            Completá los datos del encuentro para publicarlo en la cartelera.
                        </p>
                    </div>
                    <Link
                        href="/dashboard"
                        className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium transition"
                    >
                        Volver
                    </Link>
                </div>

                {/* Resumen general si Laravel devuelve uno o más errores de validación. */}
                {Object.keys(errors).length > 0 && (
                    <div className="mb-6 bg-rose-500/15 border border-rose-500/40 text-rose-200 rounded-xl p-4 text-sm">
                        <p className="font-semibold mb-1">Revisá los campos marcados con error:</p>
                        <ul className="list-disc list-inside space-y-0.5 text-rose-300">
                            {/* Listamos cada mensaje de error devuelto por el backend. */}
                            {Object.entries(errors).map(([field, message]) => (
                                <li key={field}>{message}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Formulario principal con noValidate para que la validación estricta sea visible desde Laravel/estado. */}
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
                            placeholder="Ej: Independiente de Neuquén vs Pacífico"
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                        />
                        {/* Mostramos error específico del campo title si existe. */}
                        {errors.title && (
                            <p className="text-rose-400 text-xs mt-1.5">{errors.title}</p>
                        )}
                    </div>

                    {/* Campo Categoría (select poblado desde MySQL). */}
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
                            {/* Mapeamos las categorías recibidas desde Laravel. */}
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        {/* Error de validación para category_id. */}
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
                            {/* Error de validación para date. */}
                            {errors.date && (
                                <p className="text-rose-400 text-xs mt-1.5">{errors.date}</p>
                            )}
                        </div>

                        {/* Campo Hora opcional. */}
                        <div>
                            <label htmlFor="time" className="block text-sm font-medium text-slate-300 mb-1.5">
                                Hora (opcional)
                            </label>
                            <input
                                id="time"
                                type="text"
                                value={data.time}
                                onChange={(e) => setData('time', e.target.value)}
                                placeholder="Ej: 16:00 hs"
                                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                            />
                            {/* Error de validación para time. */}
                            {errors.time && (
                                <p className="text-rose-400 text-xs mt-1.5">{errors.time}</p>
                            )}
                        </div>
                    </div>

                    {/* Campo Ubicación / Cancha. */}
                    <div>
                        <label htmlFor="location" className="block text-sm font-medium text-slate-300 mb-1.5">
                            Cancha o ubicación *
                        </label>
                        <input
                            id="location"
                            type="text"
                            value={data.location}
                            onChange={(e) => setData('location', e.target.value)}
                            placeholder="Ej: Estadio La Chacra, Neuquén"
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                        />
                        {/* Error de validación para location. */}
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
                            {/* Error de validación para price. */}
                            {errors.price && (
                                <p className="text-rose-400 text-xs mt-1.5">{errors.price}</p>
                            )}
                        </div>

                        {/* Campo Nota de precio opcional. */}
                        <div>
                            <label htmlFor="price_note" className="block text-sm font-medium text-slate-300 mb-1.5">
                                Aclaración de entrada (opcional)
                            </label>
                            <input
                                id="price_note"
                                type="text"
                                value={data.price_note}
                                onChange={(e) => setData('price_note', e.target.value)}
                                placeholder="Ej: Socios gratis / Bono contribución"
                                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                            />
                            {/* Error de validación para price_note. */}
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
                            placeholder="Detalles del partido, fecha del torneo, accesos o información útil..."
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-emerald-500"
                        />
                        {/* Error de validación para description. */}
                        {errors.description && (
                            <p className="text-rose-400 text-xs mt-1.5">{errors.description}</p>
                        )}
                    </div>

                    {/* Campo Imagen (JPG, JPEG, PNG, WEBP, máx 2MB). */}
                    <div>
                        <label htmlFor="image" className="block text-sm font-medium text-slate-300 mb-1.5">
                            Imagen del partido (JPG, PNG, WEBP · máx. 2 MB) *
                        </label>
                        <input
                            id="image"
                            type="file"
                            accept=".jpg,.jpeg,.png,.webp,image/*"
                            onChange={handleImageChange}
                            className="w-full text-sm text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-emerald-500 file:text-slate-950 hover:file:bg-emerald-400 cursor-pointer"
                        />
                        {/* Error de validación para image (formato, tamaño o faltante). */}
                        {errors.image && (
                            <p className="text-rose-400 text-xs mt-1.5">{errors.image}</p>
                        )}

                        {/* Vista previa de la imagen seleccionada si existe. */}
                        {previewUrl && (
                            <div className="mt-3">
                                <p className="text-xs text-slate-400 mb-1">Vista previa:</p>
                                <img
                                    src={previewUrl}
                                    alt="Vista previa del partido"
                                    className="h-40 w-auto rounded-xl object-cover border border-slate-800"
                                />
                            </div>
                        )}
                    </div>

                    {/* Botones de envío y cancelación. */}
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
                            {processing ? 'Guardando...' : 'Publicar partido'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}