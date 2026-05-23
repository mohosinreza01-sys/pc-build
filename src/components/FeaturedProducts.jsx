import { Star, ShoppingCart, Eye } from "lucide-react";

const products = [
    {
        name: "MSI RTX 4070 VENTUS 12GB GDDR6X Graphics Card",
        brand: "MSI",
        price: 66000,
        oldPrice: 72000,
        stock: 6,
        tag: "Best Seller",
        image:
            "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad",
    },
    {
        name: "AMD Ryzen 7 7700X 8-Core 16-Thread Processor",
        brand: "AMD",
        price: 38000,
        oldPrice: 42000,
        stock: 4,
        tag: "Hot Deal",
        image:
            "https://images.unsplash.com/photo-1587202372775-98927b6c9c1f",
    },
    {
        name: "ASUS TUF Gaming B650-PLUS WiFi Motherboard",
        brand: "ASUS",
        price: 22000,
        oldPrice: 25000,
        stock: 5,
        tag: "Official",
        image:
            "https://images.unsplash.com/photo-1587202372750-4d1a1a1c9c10",
    },
    {
        name: "Corsair Vengeance 32GB DDR5 6000MHz RAM Kit",
        brand: "Corsair",
        price: 14000,
        oldPrice: 16000,
        stock: 10,
        tag: "Gaming",
        image:
            "https://images.unsplash.com/photo-1562976540-1502c2145186",
    },
    {
        name: "Samsung 980 Pro 1TB NVMe Gen4 SSD Storage",
        brand: "Samsung",
        price: 11000,
        oldPrice: 13000,
        stock: 8,
        tag: "Fast Storage",
        image:
            "https://images.unsplash.com/photo-1591488320449-011701bb6704",
    },
    {
        name: "LG UltraGear 27-inch 144Hz IPS Gaming Monitor",
        brand: "LG",
        price: 32000,
        oldPrice: 35000,
        stock: 3,
        tag: "Gaming Display",
        image:
            "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc",
    },
];

export default function FeaturedProducts() {
    return (
        <section className="bg-[#f5f3ef] py-16 font-sans">

            <div className="max-w-6xl mx-auto px-6">

                {/* HEADER */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-semibold text-[#2b2521] tracking-tight">
                        Featured Products
                    </h2>
                    <p className="text-sm text-[#7a6e63] mt-2">
                        Premium Bangladeshi PC Components Collection
                    </p>
                </div>

                {/* GRID */}
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

                    {products.map((p, i) => (
                        <div
                            key={i}
                            className="group bg-white border border-[#e8e0d8] rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-xl"
                        >

                            {/* TAG + STAR */}
                            <div className="flex justify-between items-center mb-3">
                                <span className="text-xs px-2 py-1 bg-[#f1ece6] text-[#2b2521] rounded-md">
                                    {p.tag}
                                </span>

                                <Star size={16} className="text-[#d6b77a]" />
                            </div>

                            {/* IMAGE */}
                            <div className="w-full h-52 mb-4 rounded-xl overflow-hidden bg-white flex items-center justify-center">
                                <img
                                    src={p.image}
                                    alt={p.name}
                                    className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-300"
                                />
                            </div>

                            {/* PRODUCT NAME */}
                            <h3 className="text-[15px] font-medium text-[#2b2521] leading-snug tracking-tight">
                                {p.name}
                            </h3>

                            {/* BRAND */}
                            <p className="text-xs text-[#8a7c70] mt-1 tracking-wide">
                                Brand:{" "}
                                <span className="text-[#2b2521] font-medium">
                                    {p.brand}
                                </span>
                            </p>

                            {/* PRICE + STOCK */}
                            <div className="mt-4 flex items-end justify-between">

                                <div>
                                    <p className="text-xl font-semibold text-[#2b2521] tracking-tight">
                                        ৳ {p.price}
                                    </p>

                                    <p className="text-xs line-through text-gray-400">
                                        ৳ {p.oldPrice}
                                    </p>
                                </div>

                                <span className="text-[11px] text-green-700 font-medium">
                                    In Stock: {p.stock}
                                </span>

                            </div>

                            {/* BUTTONS */}
                            <div className="mt-5 flex gap-2">

                                <button className="flex-1 flex items-center justify-center gap-2 bg-[#2b2521] text-white py-2.5 rounded-lg text-xs font-medium tracking-wide hover:bg-black transition">
                                    <ShoppingCart size={14} />
                                    Add to Cart
                                </button>

                                <button className="px-3 border border-[#e8e0d8] rounded-lg hover:bg-[#f7f4f0] transition">
                                    <Eye size={14} />
                                </button>

                            </div>

                            {/* ACCENT LINE */}
                            <div className="mt-4 h-[2px] w-0 bg-[#d6b77a] group-hover:w-full transition-all duration-300"></div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}