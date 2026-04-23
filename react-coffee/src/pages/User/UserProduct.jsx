import React, { useEffect, useState } from "react";
import { getProducts } from "../../services/productService";

const UserProduct = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  
  // Is modal animated in?
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const data = await getProducts();
        setProducts(data.filter((p) => p.is_active));
      } catch (error) {
        console.error("Failed to fetch products", error);
      }
    };
    fetchApi();
  }, []);

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exist = cart.find(item => item.id === product.id);
    const currentCartQty = exist ? exist.quantity : 0;

    // check out of stock or quantity exceed
    if (product.qty <= 0) {
      alert("Sorry, this item is currently out of stock!");
      return;
    }

    if (currentCartQty + 1 > product.qty) {
      alert(`Sorry, you cannot add more. Only ${product.qty} items of ${product.name} are available in stock!`);
      return;
    }

    if (exist) {
      cart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: Number(product.price),
        quantity: 1,
        image: product.image_path
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // ✅ THIS IS THE KEY
    window.dispatchEvent(new Event("cartUpdated"));

    const total = cart.reduce((sum, i) => sum + i.quantity, 0);
    alert(`🛒 Total: ${total}`);
  };

  // Filter & Sort
  const filteredProducts = products
    .filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "price-low") return Number(a.price) - Number(b.price);
      if (sortBy === "price-high") return Number(b.price) - Number(a.price);
      if (sortBy === "name-az") return a.name.localeCompare(b.name);
      if (sortBy === "name-za") return b.name.localeCompare(a.name);
      return 0;
    });

  const openModal = (product) => {
    setSelectedProduct(product);
    setTimeout(() => {
      setIsModalOpen(true);
    }, 10);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedProduct(null);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-serif">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-green-900 tracking-tight mb-4">
            Our Coffee Menu
          </h1>
          <div className="w-24 h-1.5 bg-green-500 mx-auto rounded-full"></div>
          <p className="mt-5 text-gray-500 text-lg md:text-xl">Freshly brewed, perfectly crafted.</p>
        </div>

        {/* Search & Sort Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8 max-w-2xl mx-auto">
          {/* Search Input */}
          <div className="relative flex-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search coffee by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm transition-shadow"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 rounded-xl border border-gray-200 bg-white shadow-sm text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent cursor-pointer sm:w-48"
          >
            <option value="default">Sort by</option>
            <option value="price-low">Price: Low → High</option>
            <option value="price-high">Price: High → Low</option>
            <option value="name-az">Name: A → Z</option>
            <option value="name-za">Name: Z → A</option>
          </select>
        </div>

        {/* Results Count */}
        {searchQuery && (
          <p className="text-sm text-gray-400 mb-4 text-center">
            {filteredProducts.length} {filteredProducts.length === 1 ? "result" : "results"} found
          </p>
        )}

        {/* Product Grid - Fully Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {filteredProducts.length === 0 ? (
            <div className="col-span-full text-center py-16">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <p className="text-gray-400 text-lg">No coffee found matching "{searchQuery}"</p>
            </div>
          ) : filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden border border-gray-100 group"
            >
              {/* Image Container - Aspect Ratio 4:3 ensures perfect responsive sizing, absolute inset-0 forces it inside */}
              <div className="relative w-full aspect-[4/3] bg-green-50 overflow-hidden shrink-0">
                {product.image_path ? (
                  <img
                    src={`http://127.0.0.1:8000/storage/products/${product.image_path}?t=${new Date(product.updated_at).getTime()}`}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  />
                  
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-green-300 bg-green-50">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-xs mt-2 font-medium">No Image</span>
                  </div>
                )}
                
                {/* Stock Badge Overlay */}
                <div className={`absolute top-4 right-4 text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md z-10 
                  ${product.qty > 0 ? "bg-green-600 text-white" : "bg-red-500 text-white"}`}
                >
                  {product.qty > 0 ? "In Stock" : "Sold Out"}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col grow">
                <div className="flex justify-between items-start mb-2 gap-2">
                  <h2 className="text-lg font-bold text-gray-900 truncate" title={product.name}>
                 {product.name}
                  </h2>
                  <span className="text-lg font-black text-green-600 shrink-0">
                    ${Number(product.price).toFixed(2)}
                  </span>
                </div>
                <h1>Stock: {product.qty}</h1>
                <p className="text-sm text-gray-500 line-clamp-2 grow mb-6 min-h-[40px]">
                  {product.description || "No description available."}
                </p>

                {/* Buttons Row */}
                <div className="flex gap-3 mt-auto shrink-0">
                  <button
                    onClick={() => openModal(product)}
                    className="flex-1 py-3 rounded-xl border border-green-600 text-green-700 font-semibold text-sm hover:bg-green-50 active:bg-green-100 transition-colors duration-200"
                  >
                    Read Me
                  </button>
                  <button
                    disabled={product.qty <= 0}
                    onClick={() => addToCart(product)}
                    className={`flex-1 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 shadow-sm
                      ${product.qty > 0
                        ? "bg-green-600 text-white hover:bg-green-700 hover:shadow-md active:scale-[0.98]"
                        : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
                      }`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0 transition-transform group-hover:scale-110" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                    </svg>
                    Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ====== POPUP MODAL ====== */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
          
          {/* Backdrop (Dark Background) */}
          <div 
            onClick={closeModal}
            className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ease-out
              ${isModalOpen ? "opacity-100" : "opacity-0"}`}
          ></div>

          {/* Modal Content Box */}
          <div 
            className={`relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] transition-all duration-300 ease-out origin-center
              ${isModalOpen ? "scale-100 translate-y-0 opacity-100" : "scale-[0.9] translate-y-8 opacity-0"}`}
          >
            {/* Close Button overlapping the image */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 text-gray-800 hover:bg-white hover:text-green-700 shadow-md transition-all active:scale-90"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Modal Image - Aspect Video prevents overflow natively */}
            <div className="relative w-full aspect-video sm:aspect-[4/3] bg-green-50 shrink-0">
              {selectedProduct.image_path ? (
                <img
                  src={`http://127.0.0.1:8000/storage/products/${selectedProduct.image_path}?t=${new Date(selectedProduct.updated_at).getTime()}`}
                  alt={selectedProduct.name}
                  className="absolute inset-0 w-full h-full object-contain p-2"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-green-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
            </div>

            {/* Modal Scrollable Info */}
            <div className="p-6 sm:p-8 overflow-y-auto">
              <div className="flex flex-col sm:flex-row justify-between items-start mb-6 gap-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
                  {selectedProduct.name}
                </h2>
                <span className="text-2xl sm:text-3xl font-black text-green-600 whitespace-nowrap">
                  ${Number(selectedProduct.price).toFixed(2)}
                </span>
              </div>

              {/* Data rows */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <div className="flex items-center justify-between bg-gray-50 border border-gray-100 rounded-xl px-4 py-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Stock</span>
                  <span className="font-bold text-gray-900">{selectedProduct.qty}</span>
                </div>
                <div className="flex items-center justify-between bg-gray-50 border border-gray-100 rounded-xl px-4 py-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Status</span>
                  <span className={`font-bold ${selectedProduct.is_active ? "text-green-600" : "text-red-500"}`}>
                    {selectedProduct.is_active ? "Available" : "Unavailable"}
                  </span>
                </div>
              </div>

              {/* Description */}
              {selectedProduct.description ? (
                <div className="mb-6 bg-green-50/50 p-5 rounded-2xl">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-green-800 mb-2">Description</h3>
                  <p className="text-gray-700 leading-relaxed text-sm">
                    {selectedProduct.description}
                  </p>
                </div>
              ) : (
                <div className="mb-6 bg-gray-50 p-5 rounded-2xl italic text-gray-400 text-sm text-center">
                  No description available.
                </div>
              )}

              {/* Add to Cart Modal Button */}
              <button
                disabled={selectedProduct.qty <= 0}
                onClick={() => addToCart(selectedProduct)}
                className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-200 mt-2
                  ${selectedProduct.qty > 0
                    ? "bg-green-600 text-white hover:bg-green-700 shadow-xl shadow-green-600/20 active:scale-[0.98]"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
                  }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                </svg>
                {selectedProduct.qty > 0 ? "Add to Cart" : "Out of Stock"}
              </button>
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProduct;