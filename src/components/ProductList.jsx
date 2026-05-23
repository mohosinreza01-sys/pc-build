import React from "react";
import { ShoppingCart, Eye, Heart } from "lucide-react";

const products = [
  {
    name: "AMD Ryzen 7 7700X",
    price: 38000,
    oldPrice: 42000,
    stock: 18,
    totalStock: 50,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },
  {
    name: "MSI RTX 4070 Gaming X",
    price: 66000,
    oldPrice: 72000,
    stock: 5,
    totalStock: 30,
    image:
      "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad",
  },
  {
    name: "Corsair DDR5 32GB RAM",
    price: 14000,
    oldPrice: 16000,
    stock: 22,
    totalStock: 40,
    image:
      "https://images.unsplash.com/photo-1591488320449-011701bb6704",
  },
  {
    name: "ASUS B650 Motherboard",
    price: 22000,
    oldPrice: 25000,
    stock: 8,
    totalStock: 25,
    image:
      "https://images.unsplash.com/photo-1587202372750-4d1a1a1c9c10",
  },
];

export default function ProductContainer() {
  return (
    <section className="bg-[#f7f3ec] py-16 font-serif">

      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}
        <div className="mb-10">
          <h2 className="text-3xl font-semibold text-[#2f2924]">
            Featured Components
          </h2>
          <p className="text-sm text-[#6a5f55] mt-2">
            Premium stock-managed PC parts for your build
          </p>
        </div>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((p, i) => {
            const stockPercent = (p.stock / p.totalStock) * 100;

            return (
              <div
                key={i}
                className="group bg-white border border-[#e8e0d8] rounded-2xl overflow-hidden hover:shadow-2xl transition"
              >

                {/* IMAGE */}
                <div className="relative h-52 overflow-hidden bg-[#f1ece6]">

                  <img
                    src={p.image}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />

                  {/* WISHLIST */}
                  <Heart className="absolute top-3 right-3 text-white/80 hover:text-red-400 cursor-pointer" />

                </div>

                {/* CONTENT */}
                <div className="p-4">

                  <h3 className="text-sm font-medium text-[#2f2924]">
                    {p.name}
                  </h3>

                  {/* PRICE */}
                  <div className="mt-2 flex items-center gap-2">

                    <p className="text-lg font-semibold text-[#2f2924]">
                      ৳ {p.price}
                    </p>

                    <p className="text-xs line-through text-gray-400">
                      ৳ {p.oldPrice}
                    </p>

                  </div>

                  {/* STOCK TEXT */}
                  <div className="mt-3 flex justify-between text-xs text-[#6a5f55]">
                    <span>Stock Available</span>
                    <span>{p.stock} pcs</span>
                  </div>

                  {/* STOCK BAR */}
                  <div className="mt-2 w-full h-2 bg-[#ece6dd] rounded-full overflow-hidden">

                    <div
                      className={`h-full rounded-full transition-all duration-500 ${stockPercent < 20
                        ? "bg-red-500"
                        : stockPercent < 50
                          ? "bg-yellow-500"
                          : "bg-[#2f2924]"
                        }`}
                      style={{ width: `${stockPercent}%` }}
                    />

                  </div>

                  {/* BUTTONS */}
                  <div className="mt-4 flex gap-2">

                    <button className="flex-1 flex items-center justify-center gap-2 border border-[#2f2924] text-[#2f2924] py-2 rounded-lg text-xs hover:bg-[#2f2924] hover:text-white transition">
                      <Eye size={14} />
                      View
                    </button>

                    <button className="flex-1 flex items-center justify-center gap-2 bg-[#2f2924] text-white py-2 rounded-lg text-xs hover:bg-black transition">
                      <ShoppingCart size={14} />
                      Cart
                    </button>

                  </div>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}