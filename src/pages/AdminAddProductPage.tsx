import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { collection, addDoc, doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useParams } from "react-router-dom";

type ProductForm = {
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

function AdminAddProductPage() {
  const { id } = useParams();

  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductForm>();

  useEffect(() => {
    if (!id) return;

    async function loadProduct() {
      const ref = doc(db, "products", id!);
      const snapshot = await getDoc(ref);
      if (snapshot.exists()) {
        reset(snapshot.data() as ProductForm);
      }
    }

    loadProduct();
  }, [id, reset]);

  const onSubmit = async (data: ProductForm) => {
    try {
      if (id) {
        await updateDoc(doc(db, "products", id), { ...data });
      } else {
        await addDoc(collection(db, "products"), {
          ...data,
          createdAt: new Date(),
        });
      }
      setMessage({
        text: id ? "Məhsul yeniləndi!" : "Məhsul əlavə edildi!",
        type: "success",
      });
      if (!id) reset();
    } catch (err) {
      setMessage({ text: "Xəta baş verdi!", type: "error" });
      console.log(err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-white text-2xl font-bold mb-1">
          {id ? "Məhsulu redaktə et" : "Məhsul əlavə et"}
        </h1>
        <p className="text-white/40 text-sm">Məhsul məlumatlarını daxil et</p>
      </div>

      <div className="bg-[#0d1220] border border-white/[0.07] rounded-2xl p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-white/60 text-sm">Ad</label>
            <input
              type="text"
              {...register("name", { required: "Ad lazımdır" })}
              className="bg-[#080c14] border border-white/10 text-white px-4 py-2.5 rounded-lg text-sm outline-none focus:border-blue-600 transition-colors"
              placeholder="iPhone 15"
            />
            {errors.name && (
              <p className="text-red-400 text-xs">{errors.name.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-white/60 text-sm">Qiymət</label>
            <input
              type="number"
              {...register("price", {
                required: "Qiymət lazımdır",
                valueAsNumber: true,
              })}
              className="bg-[#080c14] border border-white/10 text-white px-4 py-2.5 rounded-lg text-sm outline-none focus:border-blue-600 transition-colors"
              placeholder="999"
            />
            {errors.price && (
              <p className="text-red-400 text-xs">{errors.price.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-white/60 text-sm">Açıqlama</label>
            <textarea
              {...register("description", { required: "Açıqlama lazımdır" })}
              className="bg-[#080c14] border border-white/10 text-white px-4 py-2.5 rounded-lg text-sm outline-none focus:border-blue-600 transition-colors resize-none h-24"
              placeholder="Məhsul haqqında..."
            />
            {errors.description && (
              <p className="text-red-400 text-xs">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-white/60 text-sm">Kateqoriya</label>
            <select
              {...register("category", { required: "Kateqoriya lazımdır" })}
              className="bg-[#080c14] border border-white/10 text-white px-4 py-2.5 rounded-lg text-sm outline-none focus:border-blue-600 transition-colors"
            >
              <option value="">Seç...</option>
              <option value="Elektronika">Elektronika</option>
              <option value="Geyim">Geyim</option>
              <option value="Ərzaq">Ərzaq</option>
            </select>
            {errors.category && (
              <p className="text-red-400 text-xs">{errors.category.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-white/60 text-sm">Şəkil URL</label>
            <input
              type="text"
              {...register("image", { required: "Şəkil lazımdır" })}
              className="bg-[#080c14] border border-white/10 text-white px-4 py-2.5 rounded-lg text-sm outline-none focus:border-blue-600 transition-colors"
              placeholder="https://..."
            />
            {errors.image && (
              <p className="text-red-400 text-xs">{errors.image.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors mt-2"
          >
            {id ? "Yadda saxla" : "Əlavə et"}
          </button>
        </form>
        {message && (
          <div
            className={`mt-4 px-4 py-3 rounded-lg text-sm font-medium ${
              message.type === "success"
                ? "bg-green-500/10 border border-green-500/20 text-green-400"
                : "bg-red-500/10 border border-red-500/20 text-red-400"
            }`}
          >
            {message.type === "success" ? "✅" : "❌"} {message.text}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminAddProductPage;
