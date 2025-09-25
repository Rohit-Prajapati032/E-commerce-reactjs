import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const goToDetails = () => {
    navigate(`/product/${product.id}`);
  };

  // ✅ Convert USD to INR
  const usdToInr = (usd) => {
    const rate = 83; // conversion rate
    return usd * rate;
  };

  return (
    <div
      onClick={goToDetails}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 w-full cursor-pointer"
    >
      {/* Product Image */}
      <div className="w-full h-64 sm:h-72 md:h-80 lg:h-64 xl:h-72 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h5 className="text-gray-800 font-semibold text-lg truncate">
          {product.title}
        </h5>
        <h5 className="text-red-600 font-bold mt-2 text-lg">
          ₹{usdToInr(product.price).toLocaleString("en-IN")}
        </h5>

        <div className="flex items-center gap-3 mt-3">
          <p className="text-yellow-500 font-semibold">{product.rating} ★</p>
          <p className="text-gray-500 text-sm">{product.reviews.length} reviews</p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
