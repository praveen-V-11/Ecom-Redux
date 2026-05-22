import React, {
  useEffect,
} from "react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  fetchProducts,
  addToCart,
} from "../Features/productslices";

import ProductList from "../Components/ProductList";

const Home = ({
  search,
}) => {

  const dispatch = useDispatch();

  const {
    items,
    loading,
    error,
  } = useSelector(
    (state) => state.products
  );

  useEffect(() => {

    dispatch(fetchProducts());

  }, []);

  // SEARCH FILTER
  const filteredProducts =
    items.filter((product) =>
      product.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  if (loading) {

    return <h1>Loading...</h1>;

  }

  if (error) {

    return <h1>{error}</h1>;

  }

  return (

    <div
      style={{
        padding: "20px",
      }}
    >

      <h1>Products</h1>

      <ProductList
        items={filteredProducts}
        addToCart={addToCart}
        dispatch={dispatch}
      />

    </div>
  );
};

export default Home;