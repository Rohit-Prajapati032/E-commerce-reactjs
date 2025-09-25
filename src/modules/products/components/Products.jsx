import React, { useEffect } from "react";
import { useProductStore } from "../store/products-store";
import useProduct from "../hooks/product-hook";
import ProductCard from "./ProductCard"; // ✅ no .jsx here

const Products = () => {
  const products = useProductStore((state) => state.products);
  const { fetchAllProducts } = useProduct();

  useEffect(() => {
    fetchAllProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8 lg:p-12">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-center text-gray-800">
        Our Products
      </h2>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="min-h-screen flex justify-center items-center bg-gray-100">
        <div className="w-16 h-16 border-4 border-red-600 border-t-transparent border-solid rounded-full animate-spin"></div>
      </div>
      )}
    </div>
  );
};

export default Products;
