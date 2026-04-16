import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import FavoritesPage from "./pages/FavoritesPage";
import AdminProductPage from "./pages/AdminProductPage";
import AdminAddProductPage from "./pages/AdminAddProductPage";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { PrivateRoute, PublicRoute } from "./components/ProtectedRoute";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <RegisterPage />
            </PublicRoute>
          }
        />
        <Route
          path="/favs"
          element={
            <PrivateRoute>
              <FavoritesPage />
            </PrivateRoute>
          }
        />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route
          path="/admin/products"
          element={
            <PrivateRoute>
              <AdminProductPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/add"
          element={
            <PrivateRoute>
              <AdminAddProductPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/edit/:id"
          element={
            <PrivateRoute>
              <AdminAddProductPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
