import { create } from "zustand";
import api from "../api/axios";
import type { Product } from "../products";

type CartState = {
  items: Product[];
  fetchCart: () => Promise<void>;
  addItem: (product: Product) => Promise<void>;
  clearCart: () => Promise<void>;
};

export const useCartStore = create<CartState>()((set) => ({
  items: [],
  fetchCart: async () => {
    try {
      const { data } = await api.get<Product[]>("/cart-items");
      set({ items: data });
    } catch (error) {
      console.error("Could not load the cart", error);
    }
  },
  addItem: async (product) => {
    try {
      const { data } = await api.post<Product>("/cart-items", {
        name: product.name,
        price: product.price,
      });
      set((state) => ({ items: [...state.items, data] }));
    } catch (error) {
      console.error("Could not add the item", error);
    }
  },
  clearCart: async () => {
    try {
      await api.delete("/cart-items");
      set({ items: [] });
    } catch (error) {
      console.error("Could not clear the cart", error);
    }
  },
}));