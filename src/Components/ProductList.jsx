import React from "react";

const ProductList = ({
  items,
  addToCart,
  dispatch,
}) => {

  return (

    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(4,1fr)",
        gap: "20px",
      }}
    >

      {items.map((product) => (

        <div
          key={product.id}
          style={{
            border:
              "1px solid gray",
            padding: "10px",
            borderRadius:
              "10px",
            backgroundColor:
              "white",
          }}
        >

          {/* IMAGE */}
          <img
            src={product.thumbnail}
            alt={product.title}
            width="100%"
            height="200px"
            style={{
              borderRadius:
                "10px",
            }}
          />

          {/* TITLE */}
          <h2
            style={{
              marginTop: "10px",
              fontSize: "22px",
              fontWeight: "bold",
            }}
          >
            {product.title}
          </h2>

          {/* PRICE */}
          <p
            style={{
              marginTop: "8px",
              color: "green",
              fontSize: "18px",
            }}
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
            style={{
              marginTop: "15px",
              width: "100%",
              backgroundColor:
                "green",
              color: "white",
              padding: "10px",
              border: "none",
              borderRadius:
                "8px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            Add To Cart
          </button>

        </div>

      ))}

    </div>
  );
};

export default ProductList;