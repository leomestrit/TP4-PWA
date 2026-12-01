import { useState } from "react"; // Importa useState para manejar estados locales de categoría y búsqueda
import Header from "../../Components/Header"; // Importa la barra de navegación superior
import Hero from "../../Components/Hero"; // Importa la sección principal de bienvenida
import CategoryList from "../../Components/CategoryList"; // Importa el listado de categorías para filtrar
import SearchBar from "../../Components/SearchBar"; // Importa la barra de búsqueda por texto
import EventList from "../../Components/EventList"; // Importa la grilla que renderiza las tarjetas de eventos
import Footer from "../../Components/Footer"; // Importa el pie de página

export default function Index({ events = [] }) { // Define la página Index recibiendo events desde Laravel/Inertia (por defecto [])
  const [selectedCategory, setSelectedCategory] = useState("Todos"); // Guarda la categoría activa ("Todos" al inicio)
  const [searchTerm, setSearchTerm] = useState(""); // Guarda el texto escrito en el buscador (vacío al inicio)

  // Extrae categorías únicas desde events y antepone "Todos" para el filtro general
  const categories = ["Todos", ...new Set(events.map((e) => e.category))];

  // Filtra los eventos combinando categoría seleccionada y coincidencia de texto en título, descripción o ubicación
  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      selectedCategory === "Todos" || event.category === selectedCategory; // Verdadero si es "Todos" o coincide la categoría
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) || // Busca en el título sin distinguir mayúsculas
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) || // Busca en la descripción
      event.location.toLowerCase().includes(searchTerm.toLowerCase()); // Busca en la ubicación/cancha

    return matchesCategory && matchesSearch; // Conserva solo los eventos que cumplen ambos filtros
  });

  return ( // Retorna la estructura visual de la página
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans"> {/* Contenedor a pantalla completa con footer abajo */}
      <div> {/* Agrupa el contenido principal superior */}
        <Header /> {/* Renderiza el encabezado común (debe leer usePage().props.auth para mostrar el usuario) */}
        <Hero /> {/* Renderiza el banner hero de Ascenso Neuquino */}

        <div id="categorias" className="max-w-7xl mx-auto pt-6"> {/* Contenedor de filtros con ancla #categorias */}
          <CategoryList
            categories={categories} // Pasa la lista de categorías disponibles
            selectedCategory={selectedCategory} // Indica qué categoría está seleccionada
            onSelectCategory={setSelectedCategory} // Permite cambiar la categoría seleccionada al hacer clic
          />
          <SearchBar
            searchTerm={searchTerm} // Pasa el texto actual del buscador
            onSearchChange={setSearchTerm} // Actualiza searchTerm cuando el usuario escribe
          />
        </div>

        <main id="eventos" className="scroll-mt-20"> {/* Sección principal de eventos con margen superior al hacer scroll a #eventos */}
          <EventList events={filteredEvents} /> {/* Renderiza únicamente los eventos filtrados */}
        </main>
      </div>

      <Footer /> {/* Renderiza el pie de página al final */}
    </div>
  );
}