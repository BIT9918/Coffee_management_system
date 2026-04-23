import { useEffect, useState } from "react";
import img from "../../assets/img/qr.png"
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
const Cart = () => {

  const [cart, setCart] = useState([]);
  const [showQR, setShowQR] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [purchasedItems, setPurchasedItems] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const updateStorage = (newCart) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const increaseQty = (id) => {
    const item = cart.find(i => i.id === id);
    if (item && item.stock && item.quantity >= item.stock) {
      alert(`⚠️ Only ${item.stock} available in stock for "${item.name}"`);
      return;
    }
    updateStorage(
      cart.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    updateStorage(
      cart
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    updateStorage(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePayment = () => setShowQR(true);

  const confirmPayment = async () => {
    setLoading(true);

    try {
      const items = cart.map(item => ({
        id: item.id,
        quantity: item.quantity,
      }));

      const res = await api.post("/purchase", { items });

      if (res.data.success) {
        // Success — clear cart and navigate
        localStorage.setItem("lastPurchase", JSON.stringify(cart));
        updateStorage([]);
        navigate("/user/payment-success");
      } else {
        alert(res.data.message || "Purchase failed!");
      }
    } catch (err) {
      if (err.response && err.response.data) {
        alert(err.response.data.message || "Purchase failed!");
      } else {
        alert("Network error. Please try again.");
      }
      console.error(err);
    } finally {
      setLoading(false);
      setShowQR(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex justify-center items-start p-10">

      <div className="w-full max-w-3xl bg-white border-2 border-green-300 rounded-2xl shadow-md p-6">

        <h1 className="text-2xl font-bold text-green-600 text-center mb-6">
          🛒 Your Cart
        </h1>

        {/* SUCCESS */}
        {success ? (
          <div className="text-center">
            <h2 className="text-green-600 text-xl font-bold mb-4">
             Payment Success
            </h2>

            <div className="space-y-2">
              {purchasedItems.map(item => (
                <div key={item.id} className="border rounded p-2 text-sm">
                  {item.name} × {item.quantity}
                </div>
              ))}
            </div>
          </div>
        ) : cart.length === 0 ? (
          <p className="text-center text-gray-400">Cart is empty
          <div className="mt-5 flex justify-center" >
          <a className="bg-green-700 py-2 px-2 rounded-lg text-white" href="/user/products">Go to Products</a>
          </div>
          </p>
        ) : (
          <>
            <div className="space-y-4">

              {cart.map(item => (
                <div key={item.id} className="border rounded-xl p-4 flex justify-between items-center">

                  {/* LEFT */}
                  <div className="flex items-center gap-3">
                    <img
                      src={`http://127.0.0.1:8000/storage/products/${item.image}`}
                      className="w-14 h-14 rounded object-cover"
                    />
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-gray-400">${item.price}</p>
                    </div>
                  </div>

                  {/* CENTERED QTY */}
                    <div className="flex justify-center items-center  gap-3 mb-2 mt-3">

                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="w-8 h-8 rounded-full bg-gray-200 text-lg"
                      >-</button>

                      <span className="font-semibold">{item.quantity}</span>

                      <button
                        onClick={() => increaseQty(item.id)}
                        className="w-8 h-8 rounded-full bg-green-500 text-white text-lg"
                      >+</button>
                    </div>

                  {/* RIGHT */}
                  <div className="text-right">
                      <p className="text-green-600 font-bold text-sm">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-xs text-red-400 mt-1"
                    >
                      remove
                    </button>

                  </div>

                </div>
              ))}

            </div>

            {/* TOTAL */}
            <div className="flex justify-between mt-6 border-t pt-4">
              <span className="font-semibold">Total</span>
              <span className="text-green-600 font-bold">${total.toFixed(2)}</span>
            </div>

            {/* BUTTONS */}
            <div className="flex gap-3 mt-6">

              <button
                onClick={() => window.location.href = "/"}
                className="flex-1 border border-gray-300 py-2 rounded-lg"
              >
                ➕ Add More
              </button>

              <button
                onClick={handlePayment}
                className="flex-1 bg-green-500 text-white py-2 rounded-lg"
              >
                Pay
              </button>

            </div>
          </>
        )}

      </div>

      {/* QR POPUP (NO BLACK BG) */}
      {showQR && (
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none bg-white/50">

          <div className="bg-white border border-green-200 rounded-xl shadow-xl p-5 text-center w-[500px] pointer-events-auto">

            {loading ? (
              <>
                <p className="text-sm mb-2">Processing...</p>
                <div className="animate-spin w-6 h-6 border-2 border-green-500 border-t-transparent rounded-full mx-auto"></div>
              </>
            ) : (
              <>
                <p className="font-semibold text-sm mb-3">Scan to Pay</p>

                <img
                  src={img}
                  className="w-full mx-auto mb-3 p-9"
                />

                <button
                  onClick={confirmPayment}
                  className="bg-green-500 text-white px-4 py-1 rounded text-sm"
                >
                  Done
                </button>
              </>
            )}

          </div>
        </div>
      )}

    </div>
  );
};

export default Cart;