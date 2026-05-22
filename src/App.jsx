import React, {
  useState,
} from "react";

import {
  Routes,
  Route,
} from "react-router-dom";

import {
  useSelector,
} from "react-redux";

import Navbar from "./Components/Navbar";

import Home from "./Pages/Home";

import CartPage from "./Pages/CartPage";

const App = () => {

  // SEARCH STATE
  const [search, setSearch] =
    useState("");

  // GET CART COUNT
  const { cart } = useSelector(
    (state) => state.products
  );

  return (
    <>

      {/* COMMON NAVBAR */}
      <Navbar
        search={search}
        setSearch={setSearch}
        cartCount={cart.length}
      />

      {/* ALL ROUTES */}
      <Routes>

        <Route
          path="/"
          element={
            <Home
              search={search}
            />
          }
        />

        <Route
          path="/cart"
          element={<CartPage />}
        />

      </Routes>

    </>
  );
};

export default App;