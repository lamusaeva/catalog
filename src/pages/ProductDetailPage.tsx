import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useEffect, useState } from "react";
import type { Product } from "../types/Product";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import {
  addFavorite,
  checkFavorite,
  removeFavorite,
} from "../hooks/useFavorites";

function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    async function getProductDetails() {
      try {
        const docRef = doc(db, "products", id!);
        const snapshot = await getDoc(docRef);
        if (snapshot.exists()) {
          setProduct({ id: snapshot.id, ...snapshot.data() } as Product);
        }
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    getProductDetails();
  }, [id]);

  useEffect(() => {
    if (user && product) {
      checkFavorite(user.uid, product.id).then(setAdded);
    }
  }, [user, product]);

  if (!product || loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white/50">Məhsul tapılmadı</p>
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto px-10 py-10">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors mb-6"
      >
        ← Geri
      </button>
      <div className="grid grid-cols-2 gap-10">
        <div className="rounded-2xl overflow-hidden border border-white/[0.07]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col gap-4">
          <span className="text-blue-400 text-sm font-medium">
            {product.category}
          </span>
          <h1 className="text-white text-3xl font-bold">{product.name}</h1>
          <p className="text-white/50 text-sm leading-relaxed">
            {product.description}
          </p>
          <p className="text-white text-2xl font-bold">${product.price}</p>
          <button
            onClick={async () => {
              if (!user) {
                navigate("/login");
                return;
              }
              if (added) {
                await removeFavorite(user.uid, product.id);
                setAdded(false);
              } else {
                setAdding(true);
                await addFavorite(user.uid, product.id);
                setAdding(false);
                setAdded(true);
              }
            }}
            className={`font-semibold py-3 rounded-lg text-sm transition-colors mt-4 ${
              added
                ? "bg-red-600 hover:bg-red-500 text-white"
                : "bg-blue-600 hover:bg-blue-500 text-white"
            }`}
          >
            {adding
              ? "Əlavə edilir..."
              : added
                ? "❤️ Favoritlərdən çıxart"
                : "🤍 Favoritlərə əlavə et"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
