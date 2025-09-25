import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const BuyProductPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { product } = location.state || {};

  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState("");

  if (!product) {
    return <p className="p-6 text-center text-red-600">No product selected!</p>;
  }

  const handleIncrease = () => setQuantity((prev) => prev + 1);
  const handleDecrease = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  // ✅ Conversion from USD to INR
  const usdToInr = (usd) => {
    const rate = 83; // approximate conversion rate
    return usd * rate;
  };

  const totalPriceInr = usdToInr(product.price) * quantity;

  const handlePlaceOrder = () => {
    if (!address) {
      alert("Please enter delivery address!");
      return;
    }
    navigate("/payment", {
      state: { product, quantity, totalPrice: totalPriceInr, address },
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 py-6">
      <div className="container mx-auto flex flex-col md:flex-row gap-6">
        {/* Left: Product Details */}
        <div className="md:w-2/3 bg-white p-6 rounded border">
          <div className="flex gap-6 mb-6">
            <img
              src={product.images[0]}
              alt={product.title}
              className="w-40 h-40 object-cover rounded border"
            />
            <div>
              <h1 className="text-2xl font-bold">{product.title}</h1>
              <p className="text-gray-500">Brand: {product.brand}</p>
              <p className="text-gray-700 mt-2">{product.description}</p>
              <p className="text-red-600 font-bold text-xl mt-3">
                ₹{usdToInr(product.price).toLocaleString("en-IN")}
              </p>
            </div>
          </div>

          {/* Quantity Control */}
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={handleDecrease}
              className="px-3 py-1 bg-gray-200 rounded font-bold text-lg"
            >
              -
            </button>
            <span className="text-xl">{quantity}</span>
            <button
              onClick={handleIncrease}
              className="px-3 py-1 bg-gray-200 rounded font-bold text-lg"
            >
              +
            </button>
          </div>

          {/* Delivery Address */}
          <h2 className="text-lg font-semibold mb-2">Delivery Address</h2>
          <textarea
            placeholder="Enter delivery address"
            className="w-full border rounded p-3 mb-6"
            rows="3"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          ></textarea>
        </div>

        {/* Right: Price Summary */}
        <div className="md:w-1/3 bg-white p-6 rounded border h-fit">
          <h2 className="text-xl font-semibold mb-4">Price Details</h2>
          <div className="flex justify-between mb-2">
            <span>Price ({quantity} item)</span>
            <span>₹{(usdToInr(product.price) * quantity).toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Delivery Charges</span>
            <span className="text-green-600">Free</span>
          </div>
          <hr className="my-2" />
          <div className="flex justify-between font-bold text-lg">
            <span>Total Amount</span>
            <span>₹{totalPriceInr.toLocaleString("en-IN")}</span>
          </div>
          <button
            onClick={handlePlaceOrder}
            className="w-full mt-6 bg-orange-500 text-white py-3 rounded font-semibold hover:bg-orange-600 transition"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyProductPage;
