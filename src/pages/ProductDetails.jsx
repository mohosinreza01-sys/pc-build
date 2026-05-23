import React, {
  useContext,
  useMemo,
  useState,
} from "react";

import {
  Star,
  Heart,
  ShoppingCart,
  ShieldCheck,
  Truck,
  RotateCcw,
  Minus,
  Plus,
  Check,
} from "lucide-react";

import { useParams } from "react-router-dom";

import toast from "react-hot-toast";

import { ProductContext } from "../context/ProductContext";
import { CartContext } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();

  const { products = [] } =
    useContext(ProductContext);

  const {
    addToCart,
  } = useContext(CartContext);

  const [quantity, setQuantity] =
    useState(1);

  const [wishlist, setWishlist] =
    useState(false);

  // FIND PRODUCT
  const product = useMemo(() => {
    return products.find(
      (item) =>
        String(item.id) === String(id)
    );
  }, [products, id]);

  // LOADING / NOT FOUND
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f6f7fb]">

        <div className="text-center">

          <h2 className="text-3xl font-bold text-gray-900">
            Product Not Found
          </h2>

          <p className="text-gray-500 mt-3">
            This product does not exist.
          </p>

        </div>
      </div>
    );
  }

  // SAFE DATA
  const safeProduct = {
    id: product?.id,

    name:
      product?.name ||
      "Premium Product",

    category:
      product?.category ||
      "Accessories",

    image:
      product?.image ||
      "https://via.placeholder.com/600x600",

    price: Number(product?.price || 0),

    description:
      product?.description ||
      "Experience premium quality and elegant design with this luxury product crafted for modern users.",
  };

  // ADD TO CART
  const handleAddToCart = () => {
    addToCart({
      ...safeProduct,
      quantity,
    });

    toast.success(
      `${safeProduct.name} added to cart`
    );

    // FLYING IMAGE EFFECT
    const img =
      document.createElement("img");

    img.src = safeProduct.image;

    img.className =
      "fixed w-24 h-24 object-cover rounded-2xl z-[9999] pointer-events-none animate-fly";

    img.style.left = "50%";
    img.style.top = "50%";

    document.body.appendChild(img);

    setTimeout(() => {
      img.remove();
    }, 1000);
  };

  return (
    <div className="bg-[#f6f7fb] min-h-screen py-12">

      <div className="container mx-auto px-4">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* LEFT */}
          <div>

            {/* IMAGE CARD */}
            <div className="bg-white rounded-[40px] overflow-hidden border border-gray-200 shadow-[0_20px_80px_rgba(0,0,0,0.08)] relative group">

              {/* CATEGORY */}
              <div className="absolute top-5 left-5 z-10 bg-black text-white text-xs font-semibold px-4 py-2 rounded-full tracking-wide">

                {safeProduct.category}

              </div>

              {/* WISHLIST */}
              <button
                onClick={() =>
                  setWishlist(!wishlist)
                }
                className="absolute top-5 right-5 z-10 w-12 h-12 rounded-full bg-white/90 backdrop-blur-xl flex items-center justify-center shadow-lg hover:scale-110 transition"
              >

                <Heart
                  size={20}
                  className={`transition
                  ${
                    wishlist
                      ? "fill-red-500 text-red-500"
                      : "text-gray-700"
                  }`}
                />

              </button>

              {/* IMAGE */}
              <div className="overflow-hidden">

                <img
                  src={safeProduct.image}
                  alt={safeProduct.name}
                  className="w-full h-[650px] object-cover group-hover:scale-105 transition duration-700"
                />

              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="bg-white rounded-[40px] p-8 lg:p-10 border border-gray-200 shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

            {/* CATEGORY */}
            <span className="text-xs uppercase tracking-[4px] text-indigo-600 font-bold">

              {safeProduct.category}

            </span>

            {/* TITLE */}
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mt-4">

              {safeProduct.name}

            </h1>

            {/* RATING */}
            <div className="flex items-center gap-2 mt-5">

              <div className="flex items-center gap-1">

                {[...Array(5)].map(
                  (_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  )
                )}

              </div>

              <span className="text-gray-500 text-sm">
                4.9 Rating
              </span>

              <span className="text-gray-300">
                |
              </span>

              <span className="text-green-600 text-sm font-medium flex items-center gap-1">

                <Check size={14} />

                In Stock

              </span>
            </div>

            {/* PRICE */}
            <div className="flex items-end gap-4 mt-8">

              <h2 className="text-5xl font-bold tracking-tight text-black">

                $
                {safeProduct.price.toFixed(2)}

              </h2>

              <span className="text-2xl text-gray-400 line-through mb-1">

                $
                {(
                  safeProduct.price + 40
                ).toFixed(2)}

              </span>
            </div>

            {/* DESCRIPTION */}
            <p className="text-gray-600 leading-8 mt-8 text-[15px]">

              {safeProduct.description}

            </p>

            {/* FEATURES */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">

              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">

                <Truck
                  size={22}
                  className="text-black"
                />

                <h3 className="font-semibold mt-3">
                  Free Shipping
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  Fast worldwide delivery
                </p>

              </div>

              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">

                <ShieldCheck
                  size={22}
                  className="text-black"
                />

                <h3 className="font-semibold mt-3">
                  Warranty
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  2 years official warranty
                </p>

              </div>

              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">

                <RotateCcw
                  size={22}
                  className="text-black"
                />

                <h3 className="font-semibold mt-3">
                  Returns
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  7 days easy return
                </p>

              </div>
            </div>

            {/* QUANTITY */}
            <div className="mt-10">

              <h3 className="text-sm font-semibold text-gray-700 mb-4">
                Quantity
              </h3>

              <div className="flex items-center gap-4">

                <div className="flex items-center gap-4 bg-gray-100 rounded-full px-4 py-3">

                  <button
                    onClick={() =>
                      setQuantity((prev) =>
                        prev > 1
                          ? prev - 1
                          : 1
                      )
                    }
                    className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center hover:scale-110 transition"
                  >

                    <Minus size={16} />

                  </button>

                  <span className="font-bold text-lg min-w-[30px] text-center">

                    {quantity}

                  </span>

                  <button
                    onClick={() =>
                      setQuantity(
                        (prev) =>
                          prev + 1
                      )
                    }
                    className="w-8 h-8 rounded-full bg-black text-white shadow flex items-center justify-center hover:scale-110 transition"
                  >

                    <Plus size={16} />

                  </button>

                </div>
              </div>
            </div>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10">

              {/* ADD TO CART */}
              <button
                onClick={
                  handleAddToCart
                }
                className="flex-1 py-5 rounded-2xl bg-black text-white font-semibold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_15px_40px_rgba(0,0,0,0.25)] flex items-center justify-center gap-3"
              >

                <ShoppingCart size={22} />

                Add To Cart

              </button>

              {/* BUY NOW */}
              <button className="flex-1 py-5 rounded-2xl border border-gray-300 bg-white font-semibold text-lg hover:bg-gray-100 transition">

                Buy Now

              </button>
            </div>

            {/* SECURE PAYMENT */}
            <div className="mt-8 pt-6 border-t border-gray-200">

              <p className="text-sm text-gray-500 flex items-center gap-2">

                <ShieldCheck
                  size={16}
                  className="text-green-600"
                />

                Secure payment & encrypted checkout

              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;