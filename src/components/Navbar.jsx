import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ShoppingCart } from "lucide-react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { getTotalItems, setIsCartOpen } =
    useContext(CartContext);

  return (
    <nav className="bg-[#f7f3ec] border-b border-[#e8e0d8] font-serif">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link
          to="/"
          className="text-xl font-semibold tracking-wide text-[#2f2924]"
        >
          PC Builder{" "}
          <span className="text-[#8b6f47]">
            BD
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-8 text-sm text-[#6a5f55]">

          <li>
            <Link
              className="hover:text-[#2f2924] transition"
              to="/"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              className="hover:text-[#2f2924] transition"
              to="/shop"
            >
              Shop
            </Link>
          </li>

          <li>
            <Link
              className="hover:text-[#2f2924] transition"
              to="/build-pc"
            >
              Build PC
            </Link>
          </li>

          <li>
            <Link
              className="hover:text-[#2f2924] transition"
              to="/contact"
            >
              Contact
            </Link>
          </li>

        </ul>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">

          {/* CART ICON (GLOBAL) */}
          <div
            className="relative cursor-pointer"
            onClick={() =>
              setIsCartOpen(true)
            }
          >
            <ShoppingCart className="text-[#2f2924]" />

            {/* BADGE */}
            {getTotalItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#2f2924] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                {getTotalItems()}
              </span>
            )}
          </div>

          {/* MOBILE BUTTON */}
          <button
            className="md:hidden"
            onClick={() =>
              setOpen(!open)
            }
          >
            {open ? (
              <X className="text-[#2f2924]" />
            ) : (
              <Menu className="text-[#2f2924]" />
            )}
          </button>

        </div>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden px-6 pb-4 space-y-3 text-sm text-[#6a5f55]">

          <Link
            className="block hover:text-[#2f2924]"
            to="/"
          >
            Home
          </Link>

          <Link
            className="block hover:text-[#2f2924]"
            to="/shop"
          >
            Shop
          </Link>

          <Link
            className="block hover:text-[#2f2924]"
            to="/build-pc"
          >
            Build PC
          </Link>

          <Link
            className="block hover:text-[#2f2924]"
            to="/contact"
          >
            Contact
          </Link>

        </div>
      )}

    </nav>
  );
}