import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/products/productSlice";
import categoryReducer from "../features/categories/categorySlice";
import authReducer from "../features/auth/authSlice";
import cartReducer from "../features/cart/cartSlice"; 
const store = configureStore({
  reducer: {
    products: productReducer,
    categories: categoryReducer,
    auth: authReducer,
    cart: cartReducer,
  },
});

export default store;