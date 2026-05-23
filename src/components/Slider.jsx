import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    title: "Build Your Dream PC",
    desc: "Premium gaming & workstation setups with high-performance components.",
    img: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7",
  },
  {
    title: "Next Gen Gaming Setup",
    desc: "Experience ultra performance with RTX graphics and DDR5 memory.",
    img: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad",
  },
  {
    title: "Professional Workstation",
    desc: "Powerful PCs for creators, developers and professionals.",
    img: "https://images.unsplash.com/photo-1593642634367-d91a135587b5",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const startX = useRef(0);

  // AUTO SLIDE
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [index]);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // 🖐️ TOUCH START
  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };

  // 🖐️ TOUCH END (SWIPE)
  const handleTouchEnd = (e) => {
    const endX = e.changedTouches[0].clientX;

    if (startX.current - endX > 50) {
      nextSlide(); // swipe left
    } else if (endX - startX.current > 50) {
      prevSlide(); // swipe right
    }
  };

  return (
    <section
      className="relative h-[90vh] overflow-hidden font-serif"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >

      {/* SLIDES */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-all duration-1000 ${
            i === index ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        >

          {/* IMAGE (PARALLAX EFFECT) */}
          <img
            src={slide.img}
            className={`w-full h-full object-cover transition-transform duration-1000 ${
              i === index ? "scale-110" : "scale-100"
            }`}
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* CONTENT */}
          <div className="absolute inset-0 flex items-center">

            <div className="max-w-6xl mx-auto px-6 text-white">

              <p className="text-xs tracking-[4px] text-[#d6b77a] mb-4">
                PREMIUM PC BUILDER
              </p>

              <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
                {slide.title}
              </h1>

              <p className="mt-4 text-sm md:text-base text-gray-300 max-w-xl">
                {slide.desc}
              </p>

              {/* BUTTONS */}
              <div className="mt-8 flex gap-4">

                <Link
                  to="/shop"
                  className="bg-[#d6b77a] text-black px-6 py-3 rounded-md text-sm font-medium hover:bg-white transition"
                >
                  Shop Now
                </Link>

                <Link
                  to="/build-pc"
                  className="border border-white text-white px-6 py-3 rounded-md text-sm hover:bg-white hover:text-black transition"
                >
                  Build PC
                </Link>

              </div>

            </div>

          </div>

        </div>
      ))}

      {/* LEFT ARROW */}
      <button
        onClick={prevSlide}
        className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-2 rounded-full backdrop-blur"
      >
        <ChevronLeft className="text-white" />
      </button>

      {/* RIGHT ARROW */}
      <button
        onClick={nextSlide}
        className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-2 rounded-full backdrop-blur"
      >
        <ChevronRight className="text-white" />
      </button>

      {/* DOTS */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">

        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2.5 h-2.5 rounded-full transition ${
              i === index ? "bg-[#d6b77a]" : "bg-white/40"
            }`}
          />
        ))}

      </div>

    </section>
  );
}