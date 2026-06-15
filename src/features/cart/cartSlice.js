import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};

const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;

      const existing = state.cartItems.find(
        (i) => i.key === item.key
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.cartItems.push({
          ...item,
          quantity: 1,
        });
      }
    },

    removeItem: (state, action) => {
      state.cartItems =
        state.cartItems.filter(
          (i) => i.key !== action.payload
        );
    },
  },
});

export const {
  addToCart,
  removeItem,
} = cartSlice.actions;

export default cartSlice.reducer;