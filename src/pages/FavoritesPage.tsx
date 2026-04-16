import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { getFavoriteProducts, removeFavorite } from "../hooks/useFavorites";
import type { Product } from "../types/Product";
import ProductCard from "../components/PorductCard";

function FavoritesPage() {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFavorites() {
      if (!user) return;
      const data = await getFavoriteProducts(user.uid);
      setProducts(data);
      setLoading(false);
    }
    loadFavorites();
  }, [user]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white/50">Yüklənir...</p>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-10 pt-10">
      <h1 className="text-white text-2xl font-bold mb-8">Favoritlərim</h1>
      {products.length === 0 ? (
        <p className="text-white/50">Hələ favorit əlavə etməmisən</p>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onRemove={() => {
                removeFavorite(user!.uid, product.id);
                setProducts((prev) => prev.filter((p) => p.id !== product.id));
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoritesPage;
