import React, { useState } from "react";
import { Search } from "lucide-react";

const ProductGrid = () => {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");

    const products = [
        {
            id: 1,
            name: "Ryzen 7 Gaming PC",
            price: 1299,
            category: "pc",
            image:
                "https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=1600&auto=format&fit=crop",
        },
        {
            id: 2,
            name: "Intel i9 Workstation",
            price: 1899,
            category: "pc",
            image:
                "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=1600&auto=format&fit=crop",
        },
        {
            id: 3,
            name: "RTX 4080 Graphics Card",
            price: 1199,
            category: "gpu",
            image:
                "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?q=80&w=1600&auto=format&fit=crop",
        },
        {
            id: 4,
            name: "RTX 4070 GPU",
            price: 799,
            category: "gpu",
            image:
                "https://images.unsplash.com/photo-1612810436541-336d0e1f3c79?q=80&w=1600&auto=format&fit=crop",
        },
        {
            id: 5,
            name: "Mechanical Keyboard RGB",
            price: 120,
            category: "accessory",
            image:
                "https://images.unsplash.com/photo-1595044426077-d36d9236d54a?q=80&w=1600&auto=format&fit=crop",
        },
        {
            id: 6,
            name: "Gaming Mouse Pro",
            price: 89,
            category: "accessory",
            image:
                "https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1600&auto=format&fit=crop",
        },
        {
            id: 7,
            name: "27'' 144Hz Monitor",
            price: 299,
            category: "monitor",
            image:
                "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?q=80&w=1600&auto=format&fit=crop",
        },
        {
            id: 8,
            name: "4K Ultra Monitor",
            price: 499,
            category: "monitor",
            image:
                "https://images.unsplash.com/photo-1547082299-de196ea013d6?q=80&w=1600&auto=format&fit=crop",
        },
        {
            id: 9,
            name: "Gaming Chair Elite",
            price: 350,
            category: "chair",
            image:
                "https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1600&auto=format&fit=crop",
        },
        {
            id: 10,
            name: "Office Chair Premium",
            price: 220,
            category: "chair",
            image:
                "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1600&auto=format&fit=crop",
        },
        {
            id: 11,
            name: "SSD 1TB NVMe",
            price: 150,
            category: "storage",
            image:
                "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=1600&auto=format&fit=crop",
        },
        {
            id: 12,
            name: "HDD 2TB Storage",
            price: 90,
            category: "storage",
            image:
                "https://images.unsplash.com/photo-1612810806695-30f7b2b8f2b4?q=80&w=1600&auto=format&fit=crop",
        },
    ];

    const categories = [
        "all",
        "pc",
        "gpu",
        "monitor",
        "accessory",
        "chair",
        "storage",
    ];

    const filteredProducts = products.filter((p) => {
        return (
            (category === "all" || p.category === category) &&
            p.name.toLowerCase().includes(search.toLowerCase())
        );
    });

    return (
        <section className="bg-[#f8f8f8] min-h-screen py-10">

            <div className="max-w-7xl mx-auto px-6">

                {/* Top Bar */}
                <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between mb-8">

                    {/* Search */}
                    <div className="flex items-center bg-white border rounded-md px-4 py-2 w-full md:w-1/3">
                        <Search size={18} className="text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="ml-2 w-full outline-none"
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {/* Categories */}
                    <div className="flex gap-2 flex-wrap">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setCategory(cat)}
                                className={`px-4 py-2 rounded-md border text-sm capitalize transition ${category === cat
                                        ? "bg-black text-white"
                                        : "bg-white hover:bg-gray-100"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                    {filteredProducts.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition group"
                        >

                            {/* Image */}
                            <div className="overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="h-52 w-full object-cover group-hover:scale-105 transition duration-500"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-4">

                                <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
                                    {product.name}
                                </h3>

                                <p className="mt-2 text-lg font-bold text-black">
                                    ${product.price}
                                </p>

                                <button className="mt-4 w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition">
                                    Add to Cart
                                </button>
                            </div>

                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default ProductGrid;