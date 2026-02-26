// src/features/cart/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

// Helper functions
const getCartFromStorage = (username) => {
  const key = username ? `cart_${username}` : "cart_guest";
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : [];
};

const saveCartToStorage = (username, items) => {
  const key = username ? `cart_${username}` : "cart_guest";
  localStorage.setItem(key, JSON.stringify(items));
};

// Initial state
const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Load cart on app start or login
    loadCart: (state, action) => {
      const username = action.payload || null; // null for guest
      state.items = getCartFromStorage(username);
    },

    addToCart: (state, action) => {
      const product = action.payload;
      const username = localStorage.getItem("currentUser") || null; // null for guest
      const existing = state.items.find((i) => i.id === product.id);
      if (!existing) {
        state.items.push({ ...product, quantity: 1 });
      }
      saveCartToStorage(username, state.items);
    },

    increaseQuantity: (state, action) => {
      const productId = action.payload;
      const item = state.items.find((i) => i.id === productId);
      if (item) item.quantity += 1;
      const username = localStorage.getItem("currentUser") || null;
      saveCartToStorage(username, state.items);
    },

    decreaseQuantity: (state, action) => {
      const productId = action.payload;
      const item = state.items.find((i) => i.id === productId);
      if (item && item.quantity > 1) item.quantity -= 1;
      const username = localStorage.getItem("currentUser") || null;
      saveCartToStorage(username, state.items);
    },

    removeFromCart: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter((i) => i.id !== productId);
      const username = localStorage.getItem("currentUser") || null;
      saveCartToStorage(username, state.items);
    },

    clearCart: (state) => {
      state.items = [];
      const username = localStorage.getItem("currentUser") || null;
      saveCartToStorage(username, state.items);
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  loadCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;