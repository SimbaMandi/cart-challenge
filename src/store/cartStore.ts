import { create } from "zustand";
import type { Product } from "../products";

type CartState = {
  items: Product[];
  addItem: (product: Product) => void;
};

export const useCartStore = create<CartState>()((set) => ({
  items: [],
  addItem: (product) =>
    set((state) => ({ items: [...state.items, product] })),
}));