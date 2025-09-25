import { create } from "zustand";

export const useProductStore = create((set, get) => ({
  products: [],

  // Add ek product
  addProduct: (product) =>
    set((state) => ({
      products: [...state.products, product],
    })),

  // Replace saare products
  setProducts: (products) => set({ products }),

  // Get all products
  getAllProducts: () => get().products,

  // Search products
  searchAllProduct: (query) => {
    const { products } = get();
    return products.filter(
      (p) =>
        p.title?.toLowerCase().includes(query.toLowerCase()) ||
        p.description?.toLowerCase().includes(query.toLowerCase())
    );
  },

  // Sort products
  sortProduct: (flag) => {
    const { products } = get();
    let sorted = [...products];

    if (flag === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (flag === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (flag === "rating") {
      sorted.sort((a, b) => b.rating - a.rating);
    } else if (flag === "name") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }

    set({ products: sorted });
  },
}));
