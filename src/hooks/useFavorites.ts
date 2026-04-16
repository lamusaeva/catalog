import {
  doc,
  setDoc,
  deleteDoc,
  getDoc,
  collection,
  getDocs,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import type { Product } from "../types/Product";

export async function addFavorite(userId: string, productId: string) {
  const ref = doc(db, "favorites", userId, "products", productId);
  await setDoc(ref, { productId });
}

export async function checkFavorite(userId: string, productId: string) {
  const ref = doc(db, "favorites", userId, "products", productId);
  const snapshot = await getDoc(ref);
  return snapshot.exists();
}

export async function removeFavorite(userId: string, productId: string) {
  const ref = doc(db, "favorites", userId, "products", productId);
  await deleteDoc(ref);
}

export async function getFavoriteProducts(userId: string): Promise<Product[]> {
  // 1. ID-ləri al
  const ref = collection(db, "favorites", userId, "products");
  const snapshot = await getDocs(ref);
  const ids = snapshot.docs.map((doc) => doc.data().productId);

  // 2. Məhsulları al
  const products = await Promise.all(
    ids.map(async (id) => {
      const docRef = doc(db, "products", id);
      const snap = await getDoc(docRef);
      if (snap.exists()) return { id: snap.id, ...snap.data() } as Product;
      return null;
    }),
  );

  return products.filter(Boolean) as Product[];
}
