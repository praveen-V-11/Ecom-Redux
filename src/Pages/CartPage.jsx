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

    <div className="w-full min-h-screen p-6 bg-gray-100">

      {/* HEADING */}
      <h1 className="text-4xl font-bold mb-3">
        Shopping Cart
      </h1>

      {/* TOTAL ITEMS */}
      <h2 className="text-2xl mb-8">
        Total Items: {cart.length}
      </h2>

      {/* EMPTY CART */}
      {cart.length === 0 ? (

        <div className="flex justify-center items-center h-[60vh]">

          <h2 className="text-3xl font-bold text-red-500">
            Cart is Empty
          </h2>

        </div>

      ) : (

        /* 4 DIVS PER ROW */
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(4, 1fr)",
            gap: "20px",
          }}
        >

          {cart.map((item) => (

            <div
              key={item.id}
              style={{
                border:
                  "2px solid gray",
                borderRadius:
                  "15px",
                padding: "15px",
                background: "white",
              }}
            >

              {/* IMAGE */}
              <img
                src={item.thumbnail}
                alt={item.title}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  borderRadius:
                    "10px",
                }}
              />

              {/* TITLE */}
              <h2
                style={{
                  fontSize: "22px",
                  fontWeight: "bold",
                  marginTop: "15px",
                }}
              >
                {item.title}
              </h2>

              {/* PRICE */}
              <p
                style={{
                  fontSize: "18px",
                  color: "green",
                  marginTop: "10px",
                }}
              >
                ${item.price}
              </p>

              {/* DELETE BUTTON */}
              <button
                style={{
                  width: "100%",
                  backgroundColor:
                    "red",
                  color: "white",
                  padding: "10px",
                  border: "none",
                  borderRadius:
                    "10px",
                  marginTop: "15px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "bold",
                }}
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