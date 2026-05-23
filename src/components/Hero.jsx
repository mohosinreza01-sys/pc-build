import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="bg-[#f6f2eb] min-h-screen flex items-center font-serif">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>

          <p className="text-[#8b6f47] uppercase tracking-[5px] text-xs mb-5">
            Premium Custom PC Builder
          </p>

          <h1 className="text-5xl md:text-7xl leading-[1.05] font-semibold text-[#2f2924] tracking-tight">
            Build Your <br />
            Dream Setup
          </h1>

          <p className="mt-6 text-lg text-[#6a5f55] leading-8 max-w-xl">
            Experience high-performance computing with carefully selected
            premium components. Build gaming rigs, creative workstations, and
            professional setups with confidence.
          </p>

          {/* STATS (NEW ADDITION) */}
          <div className="mt-8 flex gap-8 text-sm text-[#6a5f55]">

            <div>
              <p className="text-xl font-semibold text-[#2f2924]">500+</p>
              <p>Products</p>
            </div>

            <div>
              <p className="text-xl font-semibold text-[#2f2924]">100%</p>
              <p>Original Parts</p>
            </div>

            <div>
              <p className="text-xl font-semibold text-[#2f2924]">24/7</p>
              <p>Support</p>
            </div>

          </div>

          {/* BUTTONS */}
          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              to="/shop"
              className="bg-[#2f2924] text-white px-8 py-4 rounded-lg text-sm tracking-wide hover:bg-black transition"
            >
              Shop Now
            </Link>

            <Link
              to="/build-pc"
              className="border border-[#d6b77a] text-[#2f2924] px-8 py-4 rounded-lg text-sm hover:bg-[#d6b77a] hover:text-black transition"
            >
              Build PC
            </Link>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">

          {/* BACK LAYER */}
          <div className="absolute inset-0 bg-[#e6ddcf] rounded-[40px] rotate-2"></div>

          {/* IMAGE CARD */}
          <div className="relative bg-white p-4 rounded-[40px] shadow-xl">

            <img
              src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=1200&auto=format&fit=crop"
              alt="Gaming PC"
              className="rounded-[32px] object-cover h-[620px] w-full"
            />

            {/* BADGE */}
            <div className="absolute top-6 right-6 bg-[#2f2924] text-white text-xs px-3 py-2 rounded-lg shadow-md">
              ⚡ Premium Build
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;