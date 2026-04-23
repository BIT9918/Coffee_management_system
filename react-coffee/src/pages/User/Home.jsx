import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../../services/productService";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data.filter((p) => p.is_active));
      } catch (err) {
        console.error("Failed to load products", err);
      }
    };
    fetchProducts();
  }, []);

  // Auto-swap every 3 seconds with fade transition
  useEffect(() => {
    if (products.length <= 1) return;
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % products.length);
        setFade(true);
      }, 400);
    }, 3000);
    return () => clearInterval(interval);
  }, [products]);

  const current = products[currentIndex];
  const goToIndex = (i) => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex(i);
      setFade(true);
    }, 300);
  };

  return (
    <div className="min-h-screen flex flex-col font-serif bg-white">

      {/* ═══════ HERO SECTION ═══════ */}
      <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-950 text-white overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-[-80px] right-[-80px] w-72 h-72 bg-green-700/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-60px] left-[-60px] w-56 h-56 bg-green-600/20 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left space-y-5 max-w-xl mx-auto md:mx-0 px-4">

              <p className="uppercase tracking-[0.2em] text-green-300 text-xs sm:text-sm font-semibold">
                Premium Quality
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight break-words">
                Crafted with{" "}
                <span className="text-green-400">Passion</span> & Love
              </h1>
              <p className="text-green-100/80 text-base sm:text-lg leading-relaxed">
                Discover our hand-picked selection of the finest coffee beans from around the world, roasted to perfection.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
                <button
                  onClick={() => navigate("/user/products")}
                  className="px-6 sm:px-8 py-3 bg-green-500 hover:bg-green-400 text-green-950 font-bold rounded-xl transition-all duration-200 shadow-lg shadow-green-500/30 active:scale-95"
                >
                  Shop Now
                </button>
                <button
                  onClick={() => navigate("/user/contact")}
                  className="px-6 sm:px-8 py-3 border-2 border-green-400/50 hover:border-green-300 text-green-100 font-semibold rounded-xl transition-all duration-200"
                >
                  Contact Us
                </button>
              </div>
            </div>

            {/* Right — Product Slideshow */}
            <div className="flex flex-col items-center">
              {current ? (
                <div
                  className="w-full max-w-sm transition-all duration-500 ease-in-out"
                  style={{ opacity: fade ? 1 : 0, transform: fade ? "scale(1) translateY(0)" : "scale(0.95) translateY(12px)" }}
                >
                  {/* Product Card */}
                  <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 overflow-hidden shadow-2xl">

                    {/* IMAGE */}
                    <div className="w-full h-[260px] bg-green-950/40 overflow-hidden flex items-center justify-center rounded-t-3xl">
                      {current.image_path ? (
                        <img
                          src={`http://127.0.0.1:8000/storage/products/${current.image_path}?t=${new Date(current.updated_at).getTime()}`}
                          alt={current.name}
                          className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out hover:scale-105"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-green-400/50">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                    </div>

                      {/* TEXT */}
                      <div className="p-6 text-center h-[150px] flex flex-col justify-between">
                        <h3 className="text-xl font-bold text-white line-clamp-1">
                          {current.name}
                        </h3>
                        <p className="text-green-300 font-black text-2xl">
                          ${Number(current.price).toFixed(2)}
                        </p>

                        <p className="text-green-200/60 text-sm line-clamp-2">
                          {current.description || "Premium quality coffee"}
                        </p>

                      </div>

                    </div>

                  {/* Dot Indicators */}
                  <div className="flex justify-center gap-2 mt-6">
                    {products.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => goToIndex(i)}
                        className={`rounded-full transition-all duration-300 ${
                          i === currentIndex
                            ? "w-8 h-2.5 bg-green-400"
                            : "w-2.5 h-2.5 bg-white/30 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="w-full max-w-sm h-80 bg-white/5 rounded-3xl animate-pulse"></div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ WHY CHOOSE US ═══════ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="uppercase tracking-[0.25em] text-green-600 text-sm font-bold mb-3">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">The Coffee Experience</h2>
            <div className="w-16 h-1 bg-green-500 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Sourced Globally",
                desc: "We source the finest beans from top coffee-growing regions worldwide.",
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
                  </svg>
                ),
                title: "Freshly Roasted",
                desc: "Each batch is roasted to order, ensuring peak freshness and flavor.",
              },
              {
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
                title: "Made with Love",
                desc: "Every cup is crafted with care, passion, and attention to detail.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-green-50/60 border border-green-100 rounded-2xl p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-16 h-16 mx-auto bg-green-600 text-white rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ FEATURED PRODUCTS — Horizontal Scroll ═══════ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
            <div>
              <p className="uppercase tracking-[0.25em] text-green-600 text-sm font-bold mb-1">Featured</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Our Best Sellers</h2>
            </div>
            <button
              onClick={() => navigate("/user/products")}
              className="text-green-600 hover:text-green-700 font-bold text-sm flex items-center gap-1 transition-colors"
            >
              View All
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: "none" }}>
            {products.slice(0, 8).map((product) => (
              <div
                key={product.id}
                className="min-w-[260px] max-w-[260px] bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col snap-start shrink-0"
              >
                <div className="relative w-full h-[260px] bg-green-900 overflow-hidden rounded-t-3xl">

                {product.image_path ? (
                  <img
                    src={`http://127.0.0.1:8000/storage/products/${product.image_path}?t=${new Date(product.updated_at).getTime()}`}
                    alt={product.name}
                    className="w-full h-full object-contain transition-transform duration-500 hover:scale-105"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-green-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                )}

              </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 truncate">{product.name}</h3>
                  <p className="text-green-600 font-black text-lg mt-1">${Number(product.price).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CTA BANNER ═══════ */}
      <section className="bg-green-700 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-extrabold">Ready to Taste the Difference?</h2>
          <p className="text-green-100/80 text-lg max-w-2xl mx-auto">
            Browse our full collection and find your perfect brew. Fresh, premium, and delivered to your door.
          </p>
          <button
            onClick={() => navigate("/user/products")}
            className="px-10 py-4 bg-white text-green-700 font-bold rounded-xl text-lg hover:bg-green-50 transition-all duration-200 shadow-xl shadow-green-900/30 active:scale-95"
          >
            Browse Products
          </button>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="bg-green-950 text-green-200/80 pt-16 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="space-y-4">
              <h3 className="text-2xl font-extrabold text-white">Coffee Store</h3>
              <p className="text-sm leading-relaxed">
                Premium coffee, sustainably sourced and roasted with passion. Your daily dose of happiness in every cup.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                <li><a onClick={() => navigate("/user")} className="hover:text-green-400 transition-colors cursor-pointer">Home</a></li>
                <li><a onClick={() => navigate("/user/products")} className="hover:text-green-400 transition-colors cursor-pointer">Products</a></li>
                <li><a onClick={() => navigate("/user/cart")} className="hover:text-green-400 transition-colors cursor-pointer">Cart</a></li>
                <li><a onClick={() => navigate("/user/contact")} className="hover:text-green-400 transition-colors cursor-pointer">Contact</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Contact</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Phnom Penh, Cambodia
                </li>
                <li className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  mmengrithy24@cam-ed.com
                </li>
                <li className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +855-884-237-923  
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Opening Hours</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span className="text-green-400 font-semibold">7:00 - 22:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-green-400 font-semibold">8:00 - 22:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-green-400 font-semibold">9:00 - 20:00</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-green-800/60 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-green-400/60">
              &copy; {new Date().getFullYear()} Meng Rithy Chey. All rights reserved.
            </p>
            <div className="flex gap-5">
              {/* Social Icons */}
              <a href="https://www.tiktok.com/@bit.coder8" className="text-green-400/50 hover:text-green-400 transition-colors text-sm font-medium">Tiktok</a>
              <a href="https://web.facebook.com/meng.rithybit/" className="text-green-400/50 hover:text-green-400 transition-colors text-sm font-medium">Facebook</a>
              <a href="https://t.me/Meng_Rithy_Chey" className="text-green-400/50 hover:text-green-400 transition-colors text-sm font-medium">Telegram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;