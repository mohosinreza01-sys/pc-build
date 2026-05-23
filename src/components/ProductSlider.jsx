import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";

const ProductSlider = () => {
    const { products } = useContext(ProductContext)
    return (
        <div className="bg-white py-14 pb-12">
            <div className="container mx-auto px-4">

                {/* Header */}
                <div className="mb-10">
                    <p className="text-orange-500 text-xs tracking-[3px] uppercase font-medium">
                        Soho Collection
                    </p>
                    <h2 className="text-3xl font-bold text-gray-900 mt-2">
                        Featured Products
                    </h2>
                </div>

                {/* Slider */}
                <Swiper
                    modules={[Navigation, Autoplay]}
                    navigation
                    autoplay={{
                        delay: 2800,
                        disableOnInteraction: false,
                    }}
                    spaceBetween={24}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 4 },
                    }}
                >
                    {products.map((product) => (
                        <SwiperSlide key={product.id}>
                            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition duration-300 group">

                                {/* Image */}
                                <div className="relative bg-white">
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className="w-full h-[230px] object-cover group-hover:scale-105 transition duration-300"
                                    />

                                    <span className="absolute top-3 left-3 bg-orange-500 text-white text-[11px] px-3 py-1 rounded-md">
                                        {product.category}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="p-5 flex flex-col">

                                    {/* Title */}
                                    <h3 className="text-[15px] font-semibold text-gray-800 h-[44px] leading-6 overflow-hidden">
                                        {product.title}
                                    </h3>

                                    {/* Brand */}
                                    <p className="text-xs text-gray-400 mt-1">
                                        {product.brand}
                                    </p>

                                    {/* Description */}
                                    <p className="text-sm text-gray-500 mt-2 line-clamp-2 h-[40px]">
                                        {product.description}
                                    </p>

                                    {/* Price + Stock */}
                                    <div className="flex items-center justify-between mt-4">
                                        <p className="text-lg font-bold text-orange-500">
                                            ${product.price}
                                        </p>

                                        <span className="text-[11px] px-2 py-1 rounded bg-green-50 text-green-600 border border-green-100">
                                            In Stock
                                        </span>
                                    </div>

                                    {/* Buttons */}
                                    <div className="flex gap-2 mt-5">

                                        <button className="w-1/2 py-2.5 text-sm font-medium border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition">
                                            Details
                                        </button>

                                        <button className="w-1/2 py-2.5 text-sm font-semibold bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition shadow-sm">
                                            Add to Cart
                                        </button>

                                    </div>

                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

            </div>
        </div>
    );
};

export default ProductSlider;