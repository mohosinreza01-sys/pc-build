import React, {
  useContext,
  useMemo,
  useState,
  useEffect,
} from "react";

import {
  Heart,
  ShoppingCart,
  Star,
  Search,
  Flame,
  Sparkles,
  Tag,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  X,
} from "lucide-react";

import toast from "react-hot-toast";

import { ProductContext } from "../context/ProductContext";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const categories = [
  "All",
  "Laptop",
  "Gaming",
  "Accessories",
  "Monitor",
];

const Shop = () => {
  const { products = [] } =
    useContext(ProductContext);

  const {
    cart = [],
    setCart,
    addToCart,
  } = useContext(CartContext);

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [searchTerm, setSearchTerm] =
    useState("");

  const [wishlist, setWishlist] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [showCart, setShowCart] =
    useState(false);

  // Loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // Safe Products
  const safeProducts = useMemo(() => {
    return products.map((product, index) => ({
      id: product?.id || index,

      name:
        product?.name || "Unnamed Product",

      category:
        product?.category ||
        "Accessories",

      image:
        product?.image ||
        "https://via.placeholder.com/400x300?text=No+Image",

      price: Number(product?.price || 0),
    }));
  }, [products]);

  // Wishlist
  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter(
          (item) => item !== id
        )
        : [...prev, id]
    );
  };

  // Add To Cart
  const handleAddToCart = (product) => {
    addToCart({
      ...product,
      quantity: 1,
    });

    toast.success(
      `${product.name} added to cart`
    );

    setShowCart(true);

    // PREMIUM FLYING ANIMATION
    const img =
      document.createElement("img");

    img.src = product.image;

    img.className =
      "fixed w-20 h-20 object-cover rounded-2xl z-[9999] pointer-events-none animate-fly";

    img.style.left = "50%";
    img.style.top = "50%";

    document.body.appendChild(img);

    setTimeout(() => {
      img.remove();
    }, 1000);
  };

  // Increase Qty
  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
            ...item,
            quantity:
              (item.quantity || 1) + 1,
          }
          : item
      )
    );
  };

  // Decrease Qty
  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? {
              ...item,
              quantity:
                (item.quantity || 1) - 1,
            }
            : item
        )
        .filter(
          (item) => item.quantity > 0
        )
    );
  };

  // Remove Item
  const removeItem = (id) => {
    setCart((prev) =>
      prev.filter(
        (item) => item.id !== id
      )
    );

    toast.error("Item removed");
  };

  // Filter Products
  const filteredProducts = useMemo(() => {
    return safeProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category ===
        selectedCategory;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        );

      return (
        matchesCategory && matchesSearch
      );
    });
  }, [
    safeProducts,
    selectedCategory,
    searchTerm,
  ]);

  // Badge
  const getBadge = (index) => {
    if (index % 3 === 0) {
      return {
        text: "HOT",
        color: "bg-red-500",
        icon: <Flame size={12} />,
      };
    }

    if (index % 2 === 0) {
      return {
        text: "NEW",
        color: "bg-green-500",
        icon: <Sparkles size={12} />,
      };
    }

    return {
      text: "SALE",
      color: "bg-indigo-500",
      icon: <Tag size={12} />,
    };
  };

  // Total Price
  const totalPrice = cart.reduce(
    (acc, item) =>
      acc +
      item.price *
      (item.quantity || 1),
    0
  );

  return (
    <div className="bg-[#f6f7fb] min-h-screen">

      {/* BACKDROP */}
      <div
        onClick={() =>
          setShowCart(false)
        }
        className={`fixed inset-0 bg-black/20 backdrop-blur-[3px] z-40 transition-all duration-500
        ${showCart
            ? "opacity-100 visible"
            : "opacity-0 invisible"
          }`}
      />

      {/* PREMIUM MINI CART */}
      <div
        className={`fixed top-6 right-6 w-[370px] max-h-[88vh] bg-white/85 backdrop-blur-2xl border border-white/40 rounded-[32px] z-50 shadow-[0_20px_80px_rgba(0,0,0,0.18)] transition-all duration-500 overflow-hidden flex flex-col
        ${showCart
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-10 scale-95 pointer-events-none"
          }`}
      >

        {/* GLOW */}
        <div className="absolute -top-24 -right-24 w-52 h-52 bg-indigo-200 rounded-full blur-3xl opacity-30"></div>

        {/* HEADER */}
        <div className="relative flex items-center justify-between px-6 pt-6 pb-4 border-b border-gray-200/60">

          <div>

            <h2 className="text-[24px] font-bold tracking-tight text-gray-900">
              Shopping Cart
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              {cart.length} premium items
            </p>

          </div>

          <button
            onClick={() =>
              setShowCart(false)
            }
            className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:rotate-90 transition duration-300"
          >

            <X size={18} />

          </button>
        </div>

        {/* ITEMS */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">

          {cart.length === 0 ? (

            <div className="h-[400px] flex flex-col items-center justify-center text-center">

              <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center shadow-inner">

                <ShoppingBag
                  size={40}
                  className="text-gray-400"
                />

              </div>

              <h3 className="mt-5 text-xl font-semibold text-gray-900">
                Cart is Empty
              </h3>

              <p className="text-sm text-gray-500 mt-2 max-w-[220px]">
                Add luxury products and enjoy premium shopping
              </p>

            </div>

          ) : (

            cart.map((item, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-3xl p-4 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
              >

                <div className="flex gap-4">

                  {/* IMAGE */}
                  <div className="relative">

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 rounded-2xl object-cover"
                    />

                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-black/5 to-white/10"></div>

                  </div>

                  {/* CONTENT */}
                  <div className="flex-1 min-w-0">

                    <h3 className="font-semibold text-gray-900 line-clamp-2 leading-6">

                      {item.name}

                    </h3>

                    <div className="flex items-center justify-between mt-3">

                      <p className="text-xl font-bold tracking-tight">
                        $
                        {(
                          item.price *
                          (item.quantity || 1)
                        ).toFixed(2)}
                      </p>

                      {/* REMOVE */}
                      <button
                        onClick={() =>
                          removeItem(
                            item.id
                          )
                        }
                        className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition"
                      >

                        <Trash2 size={16} />

                      </button>
                    </div>

                    {/* QUANTITY */}
                    <div className="mt-4 flex items-center justify-between">

                      <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-full px-3 py-2 shadow-inner">

                        <button
                          onClick={() =>
                            decreaseQty(
                              item.id
                            )
                          }
                          className="w-7 h-7 rounded-full bg-white shadow hover:scale-110 transition flex items-center justify-center"
                        >

                          <Minus size={14} />

                        </button>

                        <span className="text-sm font-bold min-w-[20px] text-center">
                          {item.quantity || 1}
                        </span>

                        <button
                          onClick={() =>
                            increaseQty(
                              item.id
                            )
                          }
                          className="w-7 h-7 rounded-full bg-black text-white shadow hover:scale-110 transition flex items-center justify-center"
                        >

                          <Plus size={14} />

                        </button>

                      </div>

                      <span className="text-xs text-gray-400">
                        Premium Item
                      </span>

                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* FOOTER */}
        {cart.length > 0 && (
          <div className="relative border-t border-gray-200/60 px-6 py-5 bg-white/70 backdrop-blur-xl">

            {/* TOTAL */}
            <div className="flex items-center justify-between mb-5">

              <div>

                <p className="text-sm text-gray-500">
                  Total Price
                </p>

                <h2 className="text-3xl font-bold tracking-tight text-gray-900">

                  $
                  {totalPrice.toFixed(2)}

                </h2>

              </div>

              <div className="text-right">

                <p className="text-xs text-gray-400">
                  Including taxes
                </p>

                <p className="text-sm font-medium text-green-600 mt-1">
                  Free Shipping
                </p>

              </div>
            </div>

            {/* BUTTONS */}
            <div className="space-y-3">

              <button className="w-full py-4 rounded-2xl bg-black text-white font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">

                Secure Checkout

              </button>

              <button
                onClick={() =>
                  setShowCart(false)
                }
                className="w-full py-4 rounded-2xl border border-gray-300 font-medium hover:bg-gray-100 transition"
              >

                Continue Shopping

              </button>

            </div>
          </div>
        )}
      </div>

      {/* FLOATING CART BUTTON */}
      <div className="fixed bottom-7 right-7 z-30">

        <button
          onClick={() =>
            setShowCart(true)
          }
          className="relative group w-16 h-16 rounded-full bg-black text-white flex items-center justify-center shadow-[0_10px_40px_rgba(0,0,0,0.35)] hover:scale-110 active:scale-95 transition-all duration-300"
        >

          {/* GLOW */}
          <div className="absolute inset-0 rounded-full bg-white/10 scale-0 group-hover:scale-150 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

          <ShoppingBag
            size={24}
            className="relative z-10"
          />

          {/* COUNT */}
          <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold flex items-center justify-center border-2 border-white shadow-lg">

            {cart.length}

          </div>
        </button>
      </div>

      {/* CATEGORY */}
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-gray-200">

        <div className="container mx-auto px-4">

          <div className="flex gap-3 overflow-x-auto py-4">

            {categories.map((cat, index) => (
              <button
                key={index}
                onClick={() =>
                  setSelectedCategory(cat)
                }
                className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all duration-300
                ${selectedCategory === cat
                    ? "bg-black text-white shadow-lg"
                    : "bg-white hover:bg-black hover:text-white"
                  }`}
              >
                {cat}
              </button>
            ))}

          </div>
        </div>
      </div>

      {/* MAIN */}
      <div className="container mx-auto px-4 py-10">

        {/* SEARCH */}
        <div className="bg-white rounded-3xl p-5 border border-gray-200 mb-8 shadow-sm">

          <div className="relative">

            <Search
              size={18}
              className="absolute top-3 left-3 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search premium products..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(
                  e.target.value
                )
              }
              className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-300 outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>

        {/* LOADING */}
        {loading ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7">

            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-4 animate-pulse"
              >

                <div className="h-64 bg-gray-200 rounded-2xl"></div>

                <div className="h-4 bg-gray-200 rounded mt-4"></div>

                <div className="h-4 bg-gray-200 rounded mt-2 w-1/2"></div>

              </div>
            ))}

          </div>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7">

            {filteredProducts.map(
              (product, index) => {
                const badge =
                  getBadge(index);

                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-3xl overflow-hidden border border-gray-200 hover:shadow-2xl transition duration-500 group"
                  >

                    {/* IMAGE */}
                    <div className="relative h-[280px] overflow-hidden">

                      {/* BADGE */}
                      <div
                        className={`absolute top-4 left-4 z-10 flex items-center gap-1 text-white text-xs px-3 py-1 rounded-full ${badge.color}`}
                      >
                        {badge.icon}
                        {badge.text}
                      </div>

                      {/* WISHLIST */}
                      <button
                        onClick={() =>
                          toggleWishlist(
                            product.id
                          )
                        }
                        className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-md p-3 rounded-full shadow-lg hover:scale-110 transition"
                      >

                        <Heart
                          size={18}
                          className={`transition
                          ${wishlist.includes(
                            product.id
                          )
                              ? "fill-red-500 text-red-500"
                              : "text-gray-700"
                            }`}
                        />

                      </button>

                      {/* IMAGE */}
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                      />
                    </div>

                    {/* CONTENT */}
                    <div className="p-5">

                      <span className="text-xs uppercase tracking-widest text-indigo-600 font-bold">
                        {product.category}
                      </span>

                      <h3 className="text-[16px] font-semibold text-gray-900 mt-2 line-clamp-2 min-h-[48px]">

                        {product.name}

                      </h3>

                      {/* RATING */}
                      <div className="flex items-center gap-1 mt-3">

                        {[...Array(5)].map(
                          (_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className="fill-yellow-400 text-yellow-400"
                            />
                          )
                        )}

                        <span className="text-xs text-gray-500 ml-1">
                          4.9
                        </span>

                      </div>

                      {/* PRICE */}
                      <div className="flex items-center gap-2 mt-4">

                        <p className="text-2xl font-bold text-black">
                          $
                          {product.price.toFixed(
                            2
                          )}
                        </p>

                        <span className="text-sm text-gray-400 line-through">
                          $
                          {(
                            product.price +
                            40
                          ).toFixed(2)}
                        </span>

                      </div>

                      {/* BUTTONS */}
                      <div className="flex gap-2 mt-6">

                        <Link
                          to={`/product/${product.id}`}
                          className="w-full block text-center py-3 rounded-2xl border border-gray-300 text-sm font-medium hover:bg-gray-100 active:scale-[0.98] transition-all duration-300"
                        >
                          Details
                        </Link>

                        <button
                          onClick={() =>
                            handleAddToCart(
                              product
                            )
                          }
                          className="w-full py-3 rounded-2xl bg-black text-white text-sm font-semibold hover:bg-gray-800 transition flex items-center justify-center gap-2 shadow-lg"
                        >

                          <ShoppingCart size={16} />

                          Add

                        </button>

                      </div>
                    </div>
                  </div>
                );
              }
            )}

          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;