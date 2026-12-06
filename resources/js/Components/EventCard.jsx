// Importa el componente Link de Inertia para navegar sin recargar la página
import { Link } from '@inertiajs/react';

// Formatea una fecha YYYY-MM-DD a DD/MM/YYYY para mostrarla en español
function formatDate(dateStr) {
  // Separa el string en año, mes y día usando el guion
  const [year, month, day] = dateStr.split('-');
  // Si falta alguna parte, devuelve el valor original sin romper
  if (!year || !month || !day) return dateStr;
  // Retorna la fecha en formato día/mes/año
  return `${day}/${month}/${year}`;
}

// Formatea el precio numérico a pesos argentinos o muestra "Gratis" si es 0
function formatPrice(price, priceNote) {
  // Convierte el precio a número por seguridad
  const numericPrice = Number(price ?? 0);
  // Si el precio es 0, devuelve "Gratis" (con nota si existe)
  if (numericPrice === 0) {
    return priceNote ? `Gratis (${priceNote})` : 'Gratis';
  }
  // Formatea el número como moneda ARS sin decimales
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(numericPrice);
}

// Define el componente de tarjeta para cada evento/partido
export default function EventCard({ event }) {
  // Define una imagen de respaldo por si falla la carga de event.image
  const fallbackImage = '/storage/events/default.jpg';

  // Retorna el JSX de la tarjeta del evento
  return (
    // Contenedor principal con estilo de tarjeta y efecto hover
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition flex flex-col justify-between border border-slate-100">
      <div>
        {/* Contenedor de la imagen superior y etiqueta de categoría */}
        <div className="relative h-48 w-full overflow-hidden bg-slate-200">
          {/* Renderiza la imagen del evento y usa fallbackImage si hay error */}
          <img
            // Toma la ruta guardada en event.image (ej. /storage/events/...) o la de respaldo
            src={event.image || fallbackImage}
            // Texto alternativo descriptivo con el título del evento
            alt={event.title}
            // Ajusta la imagen al contenedor con zoom suave al pasar el mouse
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
            // Si la imagen no carga, reemplaza src por fallbackImage una sola vez
            onError={(e) => {
              // Limpia el manejador para evitar bucles infinitos
              e.currentTarget.onerror = null;
              // Asigna la imagen de respaldo
              e.currentTarget.src = fallbackImage;
            }}
          />
          {/* Badge con la categoría del evento */}
          <span className="absolute top-3 right-3 bg-green-700 text-white text-xs font-bold px-2.5 py-1 rounded-md shadow">
            {event.category?.name ?? event.category}
          </span>
        </div>

        {/* Bloque con datos principales del partido */}
        <div className="p-5">
          {/* Fecha y hora formateadas */}
          <p className="text-xs text-green-700 font-semibold mb-1">
            {formatDate(event.date)} {event.time ? `• ${event.time}` : ''}
          </p>
          {/* Título del partido */}
          <h3 className="text-lg font-bold text-slate-800 mb-2">{event.title}</h3>
          {/* Descripción resumida a dos líneas */}
          <p className="text-slate-600 text-sm mb-4 line-clamp-2">{event.description}</p>
          {/* Ubicación o estadio */}
          <p className="text-xs text-slate-500 flex items-center mb-4">
            📍 <span className="ml-1">{event.location}</span>
          </p>
        </div>
      </div>

      {/* Pie de tarjeta con precio y enlace al detalle */}
      <div className="px-5 pb-5 pt-0 flex items-center justify-between border-t border-slate-100 mt-2">
        {/* Precio formateado */}
        <span className="text-sm font-bold text-slate-900">
          {formatPrice(event.price, event.price_note)}
        </span>
        {/* Enlace de Inertia hacia la vista de detalle /eventos/{id} */}
        <Link
          href={`/eventos/${event.id}`}
          className="bg-slate-900 hover:bg-green-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition"
        >
          Ver evento
        </Link>
      </div>
    </div>
  );
}