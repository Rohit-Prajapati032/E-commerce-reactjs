import { useCartStore } from "../store/cart-store.js";

const CartPage = () => {
  const { cart, removeFromCart, clearCart } = useCartStore();

  if (cart.length === 0)
    return <p className="text-center mt-20 text-gray-500">Your cart is empty</p>;

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>
      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-col md:flex-row items-center gap-4 bg-white p-4 rounded-lg"
          >
            <img
              src={item.images[0]}
              alt={item.title}
              className="w-32 h-32 object-contain"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-red-600 font-bold">${item.price}</p>
              <p>Quantity: {item.quantity}</p>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 transition"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <button
          onClick={clearCart}
          className="bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-800 transition"
        >
          Clear Cart
        </button>
      </div>
    </div>
  );
};

export default CartPage;
