import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase";

function Navbar() {
  const { user } = useAuth();

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-10 h-16 bg-[rgba(8,12,20,0.92)] backdrop-blur-xl border-b border-white/[0.07]">
      <div className="flex items-center gap-10">
        <Link
          to="/"
          className="flex items-center gap-2 font-extrabold text-[19px] tracking-tight text-white"
        >
          <div className="w-7 h-7 bg-blue-600 rounded-[7px] flex items-center justify-center text-sm">
            ⚡
          </div>
          Catalog
        </Link>

        <div className="flex gap-1">
          <Link
            to="/"
            className="text-[14px] text-white/50 hover:text-white hover:bg-white/[0.07] px-3.5 py-1.5 rounded-lg transition-all duration-200"
          >
            Catalog
          </Link>
          <Link
            to="/favs"
            className="text-[14px] text-white/50 hover:text-white hover:bg-white/[0.07] px-3.5 py-1.5 rounded-lg transition-all duration-200"
          >
            Favoritlər
          </Link>
        </div>
      </div>

      {user ? (
        <div className="flex items-center gap-3">
          <Link
            to="/admin/products"
            className="text-[13px] text-white/50 hover:text-white hover:bg-white/[0.07] px-3 py-1.5 rounded-lg transition-all duration-200"
          >
            Admin
          </Link>
          <span className="text-[13px] text-white/50">{user.email}</span>
          <button
            onClick={() => signOut(auth)}
            className="text-[13px] font-medium text-white/50 hover:text-white border border-white/[0.07] hover:border-white/20 px-4.5 py-2 rounded-lg transition-all duration-200"
          >
            Çıxış
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="text-[13px] font-medium text-white/50 hover:text-white border border-white/[0.07] hover:border-white/20 px-4.5 py-2 rounded-lg transition-all duration-200"
          >
            Giriş
          </Link>
          <Link
            to="/register"
            className="text-[13px] font-semibold text-white bg-blue-600 hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.35)] px-5 py-2 rounded-lg transition-all duration-200"
          >
            Qeydiyyat
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
