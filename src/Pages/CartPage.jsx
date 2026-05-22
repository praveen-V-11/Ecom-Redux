import React from "react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  removeFromCart,
} from "../Features/productslices";

const CartPage = () => {
  const dispatch = useDispatch();

  const { cart } = useSelector(
    (state) => state.products
  );

  return (
    <div
      className="
        w-full
        min-h-screen
        p-5
        bg-gray-100
      "
    >
      {/* HEADING */}
      <h1
        className="
          text-3xl
          md:text-4xl
          font-bold
          mb-3
        "
      >
        Shopping Cart
      </h1>

      {/* TOTAL ITEMS */}
      <h2
        className="
          text-xl
          md:text-2xl
          mb-8
        "
      >
        Total Items: {cart.length}
      </h2>

      {/* EMPTY CART */}
      {cart.length === 0 ? (
        <div
          className="
            flex
            justify-center
            items-center
            h-[60vh]
          "
        >
          <h2
            className="
              text-2xl
              md:text-3xl
              font-bold
              text-red-500
            "
          >
            Cart is Empty
          </h2>
        </div>
      ) : (
        /* RESPONSIVE GRID */
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            gap-5
          "
        >
          {cart.map((item) => (
            <div
              key={item.id}
              className="
                border-2
                border-gray-300
                rounded-2xl
                p-4
                bg-white
                shadow-md
                hover:shadow-xl
                transition
                duration-300
              "
            >
              {/* IMAGE */}
              <img
                src={item.thumbnail}
                alt={item.title}
                className="
                  w-full
                  h-[220px]
                  object-cover
                  rounded-xl
                "
              />

              {/* TITLE */}
              <h2
                className="
                  text-xl
                  font-bold
                  mt-4
                "
              >
                {item.title}
              </h2>

              {/* PRICE */}
              <p
                className="
                  text-lg
                  text-green-600
                  font-semibold
                  mt-2
                "
              >
                ${item.price}
              </p>

              {/* DELETE BUTTON */}
              <button
                className="
                  w-full
                  bg-red-500
                  hover:bg-red-600
                  text-white
                  py-2
                  rounded-xl
                  mt-4
                  font-bold
                  transition
                  duration-300
                "
                onClick={() =>
                  dispatch(
                    removeFromCart(item)
                  )
                }
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CartPage;