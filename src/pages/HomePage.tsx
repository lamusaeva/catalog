import { useState } from "react";
import ProductCard from "../components/PorductCard";
import { useProducts } from "../hooks/useProducts";

const categories = ["Hamısı", "Elektronika", "Geyim"];

function HomePage() {
  const [activeCategory, setActiveCategory] = useState("Hamısı");
  const [search, setSearch] = useState("");

  const { products, loading } = useProducts();

  const filteredProducts = products
    .filter(
      (item) => activeCategory === "Hamısı" || item.category === activeCategory,
    )
    .filter((item) => item.name.toLowerCase().includes(search.toLowerCase()));

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white/50">Yüklənir...</p>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-10 pt-10">
      {/* Başlıq + Axtarış */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-white text-2xl font-bold">Bütün məhsullar</h1>
        <input
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Axtar..."
          className="bg-[#0d1220] border border-white/10 text-white placeholder:text-white/30 px-4 py-2 rounded-lg text-sm outline-none focus:border-blue-600 transition-colors w-64"
        />
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg text-sm transition-colors duration-200 ${
              activeCategory === cat
                ? "bg-blue-600 text-white"
                : "bg-[#0d1220] text-white/50 border border-white/10 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Məhsul grid */}
      <div className="grid grid-cols-3 gap-4">
        {filteredProducts.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}

export default HomePage;
