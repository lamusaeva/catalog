import { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import { deleteProduct } from "../hooks/useProducts";
import { Link } from "react-router-dom";

function AdminProductsPage() {
  const { products, loading, refetch } = useProducts();
  const [deleting, setDeleting] = useState<string | null>(null);

  async function handleDelete(id: string) {
    setDeleting(id);
    await deleteProduct(id);
    refetch();
    setDeleting(null);
  }

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white/50">Yüklənir...</p>
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto px-10 pt-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-white text-2xl font-bold">Məhsullar</h1>
        <a
          href="/admin/add"
          className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          + Əlavə et
        </a>
      </div>

      <div className="flex flex-col gap-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-[#0d1220] border border-white/[0.07] rounded-xl px-5 py-4 flex items-center gap-4"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-14 h-14 object-cover rounded-lg"
            />

            <div className="flex-1">
              <p className="text-white font-semibold">{product.name}</p>
              <p className="text-white/40 text-sm">
                {product.category} · ${product.price}
              </p>
            </div>

            <button
              onClick={() => handleDelete(product.id)}
              className="text-red-400 hover:text-red-300 border border-red-400/20 hover:border-red-400/40 text-sm px-3 py-1.5 rounded-lg transition-colors"
            >
              {deleting === product.id ? "Silinir..." : "Sil"}
            </button>
            <Link
              to={`/admin/edit/${product.id}`}
              className="text-blue-400 hover:text-blue-300 border border-blue-400/20 hover:border-blue-400/40 text-sm px-3 py-1.5 rounded-lg transition-colors"
            >
              Edit
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminProductsPage;
