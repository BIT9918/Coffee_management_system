import { useEffect, useState } from "react";

const PaymentSuccess = () => {

  const [items, setItems] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("lastPurchase")) || [];
    setItems(data);
  }, []);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-green-50 flex justify-center items-center relative overflow-hidden">

      {/* ❄️ ADVANCED SNOW */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(60)].map((_, i) => {
          const size = Math.random() * 8 + 4; // 4px → 12px
          return (
            <div
              key={i}
              className="absolute rounded-full animate-snow"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `${Math.random() * 100}%`,
                background: "linear-gradient(135deg, #22c55e, #bbf7d0)",
                boxShadow: "0 0 8px rgba(34,197,94,0.6)",
                animationDuration: `${4 + Math.random() * 6}s`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          );
        })}
      </div>

      {/* RECEIPT CARD */}
      <div className="bg-white/90 backdrop-blur-md border border-green-200 shadow-2xl rounded-3xl p-8 w-full max-w-md z-10">

        <h1 className="text-center text-green-600 text-2xl font-bold mb-2">
          🎄 Payment Successful
        </h1>

        <p className="text-center text-sm text-gray-400 mb-6">
          Your order has been completed
        </p>

        {/* RECEIPT */}
        <div className="bg-green-50 rounded-xl p-4 space-y-3 mb-4">

          {items.map(item => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>{item.name} × {item.quantity}</span>
              <span className="font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}

        </div>

        {/* TOTAL */}
        <div className="flex justify-between font-bold text-green-600 text-lg border-t pt-3">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>

        {/* BUTTON */}
        <button
          onClick={() => window.location.href = "/"}
          className="mt-6 w-full bg-green-500 hover:bg-green-600 transition text-white py-3 rounded-xl shadow-md"
        >
          Back to Shop
        </button>

      </div>

      {/* 🎯 ANIMATION STYLE */}
      <style>{`
        @keyframes snow {
          0% {
            transform: translateY(-20px) translateX(0px);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          50% {
            transform: translateY(50vh) translateX(20px);
          }
          100% {
            transform: translateY(100vh) translateX(-20px);
            opacity: 0;
          }
        }

        .animate-snow {
          animation-name: snow;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>

    </div>
  );
};

export default PaymentSuccess;