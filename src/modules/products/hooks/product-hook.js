import { useProductStore } from "../store/products-store";
import { getProducts } from "../services/product-service";

const useProduct = () => {
  const addProduct = useProductStore((state) => state.addProduct);
  const setProducts = useProductStore((state) => state.setProducts);

  const fetchAllProducts = async () => {
    try {
      const products = await getProducts();
      setProducts(products); // replace all at once
      // ya forEach se ek ek add karna ho to:
      // products.forEach((product) => addProduct(product));
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  };

  return {
    fetchAllProducts,
  };
};

export default useProduct;
