import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="absolute inset-0 top-56 bg-[#1c3e56] w-full h-28 rounded-full flex items-center justify-center">
      <nav className="flex  items-center justify-center gap-12">
        <Link
          to="/"
          className="text-white hover:underline font-semibold text-4xl"
        >
          Home
        </Link>
        <Link
          to="/about"
          className="text-white hover:underline font-semibold text-2xl"
        >
          About Us
        </Link>
        <Link
          to="/products"
          className="text-white hover:underline font-semibold text-2xl"
        >
          New Products
        </Link>
        <Link
          to="/sales"
          className="text-white hover:underline font-semibold text-2xl"
        >
          Best Sales
        </Link>
        <Link
          to="/offers"
          className="text-white hover:underline font-semibold text-2xl"
        >
          Special Offers
        </Link>
        <Link
          to="/products"
          className="text-white hover:underline font-semibold text-2xl"
        >
          Quick Finds
        </Link>
        <Link
          to="/contact"
          className="text-white hover:underline font-semibold text-2xl"
        >
          Contact Us
        </Link>
        <Link
          to="/doffers"
          className="text-white hover:underline font-semibold text-2xl ml-80 bg-[#01e281] px-4 py-2 rounded-full h-24 w-80 flex items-center justify-center"
        >
          Daily Offers
        </Link>
      </nav>
    </div>
  );
};

export default Navbar;
