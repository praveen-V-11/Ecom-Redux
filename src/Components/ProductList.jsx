import React from "react";

const ProductList = ({
  items,
  addToCart,
  dispatch,
}) => {
  return (
    <div
      className="
        grid
        grid-cols-1
        sm:grid-cols-1
        md:grid-cols-2
        lg:grid-cols-3
        gap-5
        p-5
      "
    >
      {items.map((product) => (
        <div
          key={product.id}
          className="
            border
            rounded-xl
            bg-white
            shadow-md
            p-4
            hover:shadow-xl
            transition
            duration-300
          "
        >
          {/* IMAGE */}
          <img
            src={product.thumbnail}
            alt={product.title}
            className="
              w-full
              h-[220px]
              object-cover
              rounded-lg
            "
          />

          {/* TITLE */}
          <h2
            className="
              mt-3
              text-xl
              font-bold
            "
          >
            {product.title}
          </h2>

          {/* PRICE */}
          <p
            className="
              mt-2
              text-green-600
              text-lg
              font-semibold
            "
          >
            ${product.price}
          </p>

          {/* BUTTON */}
          <button
            onClick={() =>
              dispatch(
                addToCart(product)
              )
            }
            className="
              mt-4
              w-full
              bg-green-600
              hover:bg-green-700
              text-white
              py-2
              rounded-lg
              font-semibold
              transition
              duration-300
            "
          >
            Add To Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;