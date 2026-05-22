import React from "react";

import { Link } from "react-router-dom";

const Navbar = ({
  search,
  setSearch,
  cartCount,
}) => {

  return (

    <div
      style={{
        display: "flex",
        justifyContent:
          "space-between",
        alignItems: "center",
        padding: "15px 30px",
        background: "black",
        color: "white",
      }}
    >

      <Link
        to="/"
        style={{
          color: "white",
          textDecoration:
            "none",
        }}
      >
        <h2>E-Commerce App</h2>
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
        style={{
          padding: "10px",
          width: "300px",
          borderRadius: "5px",
          border: "none",
        }}
      />

      {/* CART BUTTON */}
      <Link to="/cart">

        <button
          style={{
            padding:
              "10px 20px",
            background:
              "orange",
            border: "none",
            borderRadius:
              "5px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Cart ({cartCount})
        </button>

      </Link>

    </div>
  );
};

export default Navbar;