import React from "react";

import { Link } from "react-router-dom";

const Navbar = ({
  search,
  setSearch,
  cartCount,
}) => {
  return (
    <div
      className="
        bg-black
        text-white
        px-4
        py-4
        flex
        flex-col
        gap-4

        md:flex-row
        md:justify-between
        md:items-center
      "
    >
      {/* LOGO */}
      <Link
        to="/"
        className="text-center md:text-left"
      >
        <h2
          className="
            text-2xl
            font-bold
          "
        >
          E-Commerce App
        </h2>
      </Link>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search Products..."
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
        className="
          w-full
          md:w-[350px]
          px-4
          py-2
          rounded-lg
          outline-none
          text-black
          bg-white
          placeholder:text-gray-500
        "
      />

      {/* CART BUTTON */}
      <Link
        to="/cart"
        className="w-full md:w-auto"
      >
        <button
          className="
            w-full
            md:w-auto
            bg-orange-500
            hover:bg-orange-600
            text-white
            px-5
            py-2
            rounded-lg
            font-bold
            transition
            duration-300
          "
        >
          Cart ({cartCount})
        </button>
      </Link>
    </div>
  );
};

export default Navbar;