import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

export const fetchProducts =
  createAsyncThunk(
    "products/fetchProducts",
    async () => {

      const response =
        await fetch(
          "https://dummyjson.com/products"
        );

      const data =
        await response.json();

      return data.products;
    }
  );

const productSlice = createSlice({
  name: "products",

  initialState: {
    items: [],
    cart: [],
    loading: false,
    error: null,
  },

  reducers: {

    addToCart: (
      state,
      action
    ) => {

      state.cart.push(
        action.payload
      );

    },

    removeFromCart: (
      state,
      action
    ) => {

      state.cart =
        state.cart.filter(
          (item) =>
            item.id !==
            action.payload.id
        );

    },
  },

  extraReducers: (builder) => {

    builder

      .addCase(
        fetchProducts.pending,
        (state) => {

          state.loading = true;

        }
      )

      .addCase(
        fetchProducts.fulfilled,
        (
          state,
          action
        ) => {

          state.loading = false;

          state.items =
            action.payload;

        }
      )

      .addCase(
        fetchProducts.rejected,
        (
          state,
          action
        ) => {

          state.loading = false;

          state.error =
            action.error.message;

        }
      );
  },
});

export const {
  addToCart,
  removeFromCart,
} = productSlice.actions;

export default productSlice.reducer;


