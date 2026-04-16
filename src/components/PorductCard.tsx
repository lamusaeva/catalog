import type { Product } from "../types/Product";
import { Link } from "react-router-dom";

type Props = {
  product: Product;
  onRemove?: () => void;
};

function ProductCard({ product, onRemove }: Props) {
  return (
    <Link to={`/product/${product.id}`}>
      <div className="bg-[#0d1220] border border-white/[0.07] rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-200 cursor-pointer group">
        <div className="overflow-hidden relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {onRemove && (
            <button
              onClick={(e) => {
                e.preventDefault();
                onRemove();
              }}
              className="absolute top-2 right-2 bg-red-500/80 hover:bg-red-500 text-white text-xs px-2 py-1 rounded-lg transition-colors"
            >
              ✕
            </button>
          )}
        </div>
        <div className="p-4">
          <span className="text-xs text-blue-400 font-medium">
            {product.category}
          </span>
          <h3 className="text-white font-semibold mt-1">{product.name}</h3>
          <p className="text-white/40 text-sm mt-1">{product.description}</p>
          <p className="text-white font-bold mt-3">${product.price}</p>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
