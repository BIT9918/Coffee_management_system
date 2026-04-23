import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../../services/api";
import { FiMenu, FiX, FiShoppingCart, FiLogOut } from "react-icons/fi";

function UserLayout() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalItems);
    };

    updateCartCount();

    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } catch (e) {
      console.error("Logout failed", e);
    }
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/user/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-bold font-serif">
      {/* ─── NAVBAR ─── */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <NavLink
              to="/user"
              className="text-2xl md:text-3xl font-bold text-green-600"
            >
              Coffee Store
            </NavLink>

            <nav className="hidden md:flex items-center gap-8">
              <NavLink
                to="/user"
                end
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold text-green-600"
                    : "text-gray-700 hover:text-green-600 transition"
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/user/products"
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold text-green-600"
                    : "text-gray-700 hover:text-green-600 transition"
                }
              >
                Products
              </NavLink>
              <NavLink
                to="/user/contact"
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold text-green-600"
                    : "text-gray-700 hover:text-green-600 transition"
                }
              >
                Contact
              </NavLink>

              <div className="flex items-center gap-6">
                <button
                  onClick={() => navigate("/user/cart")}
                  className="text-gray-700 hover:text-green-600 transition text-xl relative"
                  title="Cart"
                >
                  <FiShoppingCart />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full px-1 min-w-[18px] h-[18px] flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </button>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium transition"
                >
                  <FiLogOut className="text-lg" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            </nav>

            <button
              className="md:hidden text-2xl text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
              <NavLink
                to="/user"
                end
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold text-green-600 py-2"
                    : "text-gray-700 hover:text-green-600 py-2 transition"
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/user/products"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold text-green-600 py-2"
                    : "text-gray-700 hover:text-green-600 py-2 transition"
                }
              >
                Products
              </NavLink>
              <NavLink
                to="/user/contact"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "font-semibold text-green-600 py-2"
                    : "text-gray-700 hover:text-green-600 py-2 transition"
                }
              >
                Contact
              </NavLink>

              <div className="flex flex-col gap-4 pt-2 border-t">
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    navigate("/user/cart");
                  }}
                  className="flex items-center gap-3 text-gray-700 hover:text-green-600 py-2"
                >
                  <div className="relative">
                    <FiShoppingCart className="text-xl" />
                    {cartCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full px-1 min-w-[18px] h-[18px] flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </div>
                  <span>Cart</span>
                </button>

                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    handleLogout();
                  }}
                  className="flex items-center gap-3 text-red-600 hover:text-red-700 py-2 font-medium"
                >
                  <FiLogOut className="text-xl" />
                  <span>Logout</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>
    </div>
  );
}

export default UserLayout;