import React from 'react';
import { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';


const ProductCard = () => {
    const { products } = useContext(ProductContext);

    return (
        <div className="container mx-auto px-4 py-10 bg-white">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <div
                        key={product.id}
                        className="bg-white border border-blue-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300 flex flex-col"
                    >
                        {/* Product Image */}
                        <div className="overflow-hidden bg-blue-50">
                            <img
                                src={product.image}
                                alt={product.title}
                                className="w-full h-[220px] object-cover hover:scale-105 transition duration-300"
                            />
                        </div>

                        {/* Content */}
                        <div className="p-5 flex flex-col flex-1">

                            {/* Category */}
                            <span className="text-xs font-medium text-blue-600 bg-blue-50 w-fit px-3 py-1 rounded-full mb-3">
                                {product.category}
                            </span>

                            {/* Fixed Height Title */}
                            <h3 className="text-lg font-semibold text-gray-800 h-[60px] leading-7 overflow-hidden">
                                {product.title}
                            </h3>

                            {/* Brand */}
                            <p className="text-sm text-gray-400 mb-2">
                                Brand: {product.brand}
                            </p>

                            {/* Description */}
                            <p className="text-sm text-gray-500 line-clamp-2 flex-1 mb-4">
                                {product.description}
                            </p>

                            {/* Bottom */}
                            <div className="mt-auto">
                                <div className="flex items-center justify-between mb-5">
                                    <p className="text-2xl font-bold text-blue-600">
                                        ${product.price}
                                    </p>

                                    <span
                                        className={`text-xs px-3 py-1 rounded-full font-medium ${product.stock > 0
                                                ? "bg-green-100 text-green-600"
                                                : "bg-red-100 text-red-600"
                                            }`}
                                    >
                                        {product.stock > 0 ? "In Stock" : "Out of Stock"}
                                    </span>
                                </div>

                                {/* Buttons */}
                                <div className="flex gap-3">
                                    <button className="w-1/2 py-2 rounded-lg border border-blue-200 text-blue-600 bg-white hover:bg-blue-50 transition">
                                        Details
                                    </button>

                                    <button className="w-1/2 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">
                                        Add Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductCard;