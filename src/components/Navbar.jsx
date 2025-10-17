import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiSearch } from "react-icons/fi";
import { FiShoppingCart, FiUser } from "react-icons/fi";

export default function Navbar() {
  const cart = useSelector((state) => state.cart.items);
  const cartCount = cart.reduce((s, i) => s + (i.qty || 0), 0);

  return (
    <header className="bg-white shadow sticky top-0 z-40">
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* ---- Left (Logo + Menu) ---- */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="text-lg font-semibold">
              <img src="./images/Link → SVG.png" alt="Logo" className="h-6" />
            </div>
          </Link>

          <nav className="hidden md:flex gap-4 text-sm text-gray-700">
            <a href="#" className="hover:text-[#7000FF] transition">
              Muddati to‘lov
            </a>
            <a href="#" className="hover:text-[#7000FF] transition">
              Elektronika
            </a>
            <a href="#" className="hover:text-[#7000FF] transition">
              Kiyim
            </a>
          </nav>
        </div>

        {/* ---- Center (Search) ---- */}
        <div className="relative w-full sm:w-72 md:w-96 lg:w-[500px] xl:w-[600px] mx-4">
          <input
            type="text"
            placeholder="Mahsulot qidirish"
            className="w-full border border-[#7000FF] rounded-md px-4 py-2 pl-10 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#7000FF]/50 transition"
          />
          <button
            type="button"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7000FF]"
          >
            <FiSearch className="text-xl" />
          </button>
        </div>

        {/* ---- Right (Icons + Login) ---- */}
        <div className="flex items-center gap-5">
          <Link to="/cart" className="relative">
            <FiShoppingCart className="text-2xl text-gray-700 hover:text-[#7000FF] transition" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold rounded-full px-1.5">
                {cartCount}
              </span>
            )}
          </Link>

          <button className="hidden sm:flex items-center gap-2 border border-[#7000FF] text-[#7000FF] px-3 py-1.5 rounded-md hover:bg-[#7000FF] hover:text-white transition">
            <FiUser className="text-lg" />
            <span className="text-sm font-medium">Kirish</span>
          </button>
        </div>
      </div>
    </header>
  );
}
