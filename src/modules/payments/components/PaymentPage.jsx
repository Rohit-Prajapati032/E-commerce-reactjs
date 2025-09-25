import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const banks = [
  { key: "sbi", name: "State Bank of India", domain: "sbi.co.in" },
  { key: "hdfc", name: "HDFC Bank", domain: "hdfcbank.com" },
  { key: "icici", name: "ICICI Bank", domain: "icicibank.com" },
  { key: "axis", name: "Axis Bank", domain: "axisbank.com" },
  { key: "kotak", name: "Kotak Mahindra Bank", domain: "kotak.com" },
  { key: "pnb", name: "Punjab National Bank", domain: "pnbindia.in" },
  { key: "bob", name: "Bank of Baroda", domain: "bankofbaroda.in" },
];

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { product, quantity, totalPrice, address } = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState("");
  const [upiId, setUpiId] = useState("");
  const [selectedBank, setSelectedBank] = useState("");
  const [nbUsername, setNbUsername] = useState("");
  const [nbPassword, setNbPassword] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  if (!product) return <p className="p-6 text-center text-red-600">No product selected!</p>;

  const logoUrl = (domain) => `https://logo.clearbit.com/${domain}?size=80`;

  const handlePay = () => {
    if (!paymentMethod) return alert("Select a payment method!");
    if (paymentMethod === "UPI" && (!upiId || !/^[\w.\-]{3,}@[a-zA-Z]{2,}$/.test(upiId)))
      return alert("Enter valid UPI ID!");
    if (paymentMethod === "Card") {
      const num = cardNumber.replace(/\s+/g, "");
      if (num.length < 12 || num.length > 19 || !/^\d+$/.test(num)) return alert("Enter valid card number");
      if (!cardName) return alert("Enter name on card");
      if (!cardExpiry || !/^(0[1-9]|1[0-2])\/?([0-9]{2}|[0-9]{4})$/.test(cardExpiry)) return alert("Enter expiry MM/YY");
      if (!/^\d{3,4}$/.test(cardCvv)) return alert("Enter valid CVV");
    }
    if (paymentMethod === "NetBanking" && (!selectedBank || !nbUsername || !nbPassword))
      return alert("Enter bank login details");

    // Show popup
    setShowPopup(true);

    // Redirect after 2.5 seconds
    setTimeout(() => {
      setShowPopup(false);
      navigate("/"); // redirect to home page
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 lg:px-20">
      {/* Success Popup */}
      {showPopup && (
        <div className="fixed top-6 right-6 bg-green-600 text-white px-6 py-3 rounded shadow-lg z-50 animate-slide-in">
          ✅ Order Placed Successfully!
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left */}
        <div className="lg:w-2/3 bg-white rounded-md shadow-sm p-6">
          <h1 className="text-2xl font-semibold mb-4">Choose Payment Method</h1>
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            {["UPI","Card","NetBanking","COD"].map(method => (
              <button
                key={method}
                onClick={() => setPaymentMethod(method)}
                className={`flex-1 py-3 rounded border text-sm ${paymentMethod===method?"bg-indigo-50 border-indigo-500":"bg-white hover:bg-gray-100"}`}
              >
                {method==="UPI"?"UPI / Wallets": method==="Card"?"Credit / Debit Card": method==="NetBanking"?"Net Banking":"Cash on Delivery"}
              </button>
            ))}
          </div>

          {/* UPI */}
          {paymentMethod==="UPI" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col items-center p-4 border rounded-lg">
                <div className="w-56 h-56 flex items-center justify-center bg-white border rounded-md">
                  <svg width="120" height="120" viewBox="0 0 120 120">
                    <rect width="120" height="120" fill="#111827"/>
                    <rect x="8" y="8" width="28" height="28" fill="#fff"/>
                    <rect x="84" y="8" width="28" height="28" fill="#fff"/>
                    <rect x="8" y="84" width="28" height="28" fill="#fff"/>
                  </svg>
                </div>
                <p className="text-sm text-gray-600 text-center mt-2">Scan QR with your UPI app</p>
              </div>
              <div className="p-4 border rounded">
                <label className="block text-sm font-medium mb-2">Or enter your UPI ID</label>
                <input type="text" placeholder="example@upi" value={upiId} onChange={(e)=>setUpiId(e.target.value)}
                  className="w-full border rounded p-2 mb-3" />
                <button onClick={handlePay} className="bg-green-600 text-white py-2 px-4 rounded">Pay ₹{totalPrice}</button>
              </div>
            </div>
          )}

          {/* Card */}
          {paymentMethod==="Card" && (
            <div className="mb-6">
              <h3 className="font-medium mb-3">Enter Card Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input type="text" placeholder="Card Number" value={cardNumber} onChange={(e)=>setCardNumber(e.target.value)} className="w-full border rounded p-2"/>
                <input type="text" placeholder="Name on Card" value={cardName} onChange={(e)=>setCardName(e.target.value)} className="w-full border rounded p-2"/>
                <input type="text" placeholder="MM/YY" value={cardExpiry} onChange={(e)=>setCardExpiry(e.target.value)} className="w-full border rounded p-2"/>
                <input type="password" placeholder="CVV" value={cardCvv} onChange={(e)=>setCardCvv(e.target.value)} className="w-full border rounded p-2"/>
              </div>
              <button onClick={handlePay} className="bg-green-600 text-white py-2 px-4 mt-4 rounded">Pay ₹{totalPrice}</button>
            </div>
          )}

          {/* NetBanking */}
          {paymentMethod==="NetBanking" && (
            <div className="mb-6">
              <h3 className="font-medium mb-3">Select your Bank</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
                {banks.map(b=>(
                  <button key={b.key} onClick={()=>{setSelectedBank(b.name); setNbUsername(""); setNbPassword("");}}
                    className={`flex items-center gap-2 p-3 border rounded ${selectedBank===b.name?"bg-indigo-50 border-indigo-500":"bg-white"}`}>
                    <img src={logoUrl(b.domain)} alt={b.name} className="w-8 h-8 object-contain" onError={(e)=>e.target.style.display="none"} />
                    <div className="text-sm">{b.name}</div>
                  </button>
                ))}
              </div>
              {selectedBank && (
                <div className="p-4 border rounded">
                  <input type="text" placeholder="Username" value={nbUsername} onChange={(e)=>setNbUsername(e.target.value)} className="w-full border rounded p-2 mb-3"/>
                  <input type="password" placeholder="Password" value={nbPassword} onChange={(e)=>setNbPassword(e.target.value)} className="w-full border rounded p-2 mb-3"/>
                  <button onClick={handlePay} className="bg-green-600 text-white py-2 px-4 rounded">Pay via {selectedBank}</button>
                </div>
              )}
            </div>
          )}

          {/* COD */}
          {paymentMethod==="COD" && (
            <div className="p-4 border rounded">
              <p className="text-sm text-gray-600 mb-3">You will pay the delivery person in cash.</p>
              <button onClick={handlePay} className="bg-orange-500 text-white py-2 px-4 rounded">Confirm COD</button>
            </div>
          )}
        </div>

        {/* Right: Order Summary */}
        <div className="lg:w-1/3 bg-white rounded-md shadow-sm p-6 h-fit">
          <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
          <div className="flex gap-4 items-start mb-4">
            <img src={product.images?.[0]} alt={product.title} className="w-20 h-20 object-cover rounded border"/>
            <div>
              <h3 className="font-medium">{product.title}</h3>
              <p className="text-sm text-gray-500">Qty: {quantity}</p>
              <p className="text-sm text-gray-500">Brand: {product.brand}</p>
            </div>
          </div>
          <div className="flex justify-between mb-2"><span>Subtotal</span><span>₹{product.price*quantity}</span></div>
          <div className="flex justify-between mb-2"><span>Delivery</span><span className="text-green-600">Free</span></div>
          <hr className="my-2"/>
          <div className="flex justify-between font-bold text-lg"><span>Total</span><span>₹{totalPrice}</span></div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
