import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { useUserStore } from "../../auth/store/user-store"; // user store import

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const mainImageRef = useRef(null);
  const navigate = useNavigate();

  // ✅ User authentication
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);

  // ✅ Popup state
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error(err));
  }, [id]);

  // ✅ Auto close popup after 2s
  useEffect(() => {
    let timer;
    if (showLoginModal) {
      timer = setTimeout(() => setShowLoginModal(false), 2000);
    }
    return () => clearTimeout(timer);
  }, [showLoginModal]);

  if (!product)
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-100">
        <div className="w-16 h-16 border-4 border-red-600 border-t-transparent border-solid rounded-full animate-spin"></div>
      </div>
    );

  // Image zoom handlers
  const handleMouseMove = (e) => {
    const img = mainImageRef.current;
    const rect = img.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    img.style.transformOrigin = `${x}% ${y}%`;
    img.style.transform = "scale(2)";
  };

  const handleMouseLeave = () => {
    const img = mainImageRef.current;
    img.style.transformOrigin = "center center";
    img.style.transform = "scale(1)";
  };

  // ✅ Buy Now handler
  const handleBuyNow = () => {
    if (isAuthenticated) {
      navigate("/buy", { state: { product } });
    } else {
      setShowLoginModal(true);
    }
  };

  // ✅ USD to INR conversion
  const usdToInr = (usd) => {
    const rate = 83; // approximate conversion rate
    return usd * rate;
  };

  // ✅ Format number in Indian Rupees
  const formatInr = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">
      <div className="w-full flex flex-col md:flex-row bg-white rounded-lg overflow-hidden">
        {/* Left: Images */}
        <div className="md:w-1/2 bg-gray-50 flex flex-col gap-4 p-4">
          <div className="w-full h-96 overflow-hidden rounded">
            <img
              ref={mainImageRef}
              src={product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover transition-transform duration-300"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {product.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${product.title}-${idx}`}
                className="w-20 h-20 object-cover rounded cursor-pointer hover:scale-105 transition-transform"
                onClick={() => (mainImageRef.current.src = img)}
              />
            ))}
          </div>
        </div>

        {/* Right: Details */}
        <div className="md:w-1/2 p-6 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-1">{product.title}</h1>
            <p className="text-gray-600 mb-2">
              Brand: <span className="font-semibold">{product.brand}</span>
            </p>
            <p className="text-gray-500 mb-2">Category: {product.category}</p>
            <p className="text-red-600 font-bold text-2xl mb-4">
              {formatInr(usdToInr(product.price))}
            </p>
            <p className="text-gray-700 mb-4">{product.description}</p>

            <div className="flex items-center gap-4 mb-6">
              <p className="text-yellow-500 font-semibold">{product.rating} ★</p>
              <p className="text-gray-500">{product.stock} in stock</p>
            </div>

            <div className="flex gap-3 mb-6">
              <button className="bg-red-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-red-700 transition text-sm">
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="bg-blue-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-blue-700 transition text-sm"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 🔴 Auto-close Red Popup */}
      {showLoginModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-red-600 text-white p-6 rounded-lg shadow-lg w-80 text-center animate-bounce">
            <h2 className="text-xl font-bold mb-2">⚠ Please Login First</h2>
            <p className="mb-4">You need to login before buying a product.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
