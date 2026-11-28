import { useState } from "react";
import Header from "../../Components/Header";
import Hero from "../../Components/Hero";
import CategoryList from "../../Components/CategoryList";
import SearchBar from "../../Components/SearchBar";
import EventList from "../../Components/EventList";
import Footer from "../../Components/Footer";

export default function Index({ events = [] }) {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["Todos", ...new Set(events.map((e) => e.category))];

  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      selectedCategory === "Todos" || event.category === selectedCategory;
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans">
      <div>
        <Header />
        <Hero />

        <div id="categorias" className="max-w-7xl mx-auto pt-6">
          <CategoryList
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        </div>

        <main id="eventos" className="scroll-mt-20">
          <EventList events={filteredEvents} />
        </main>
      </div>

      <Footer />
    </div>
  );
}