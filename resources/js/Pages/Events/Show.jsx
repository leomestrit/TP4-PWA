import { Link } from "@inertiajs/react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";

export default function Show({ event }) {
  const priceText =
    Number(event.price) === 0
      ? event.price_note || "Gratis"
      : `$${event.price}`;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans">
      <div>
        <Header />

        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="mb-6">
            <Link
              href="/events"
              className="text-sm font-semibold text-green-700 hover:underline"
            >
              ← Volver a eventos
            </Link>
          </div>

          <article className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-100">
            <div className="relative h-64 sm:h-80 w-full overflow-hidden">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 right-4 bg-green-700 text-white text-xs font-bold px-3 py-1 rounded-md shadow">
                {event.category}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-sm text-green-700 font-semibold mb-2">
                {event.date}
                {event.time ? ` - ${event.time}` : ""}
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                {event.title}
              </h1>
              <p className="text-slate-700 text-base leading-relaxed mb-6">
                {event.description}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-slate-100">
                <p className="text-sm text-slate-600">
                  📍 <span className="font-medium">{event.location}</span>
                </p>
                <span className="text-base font-bold text-slate-900">
                  {priceText}
                </span>
              </div>
            </div>
          </article>
        </main>
      </div>

      <Footer />
    </div>
  );
}