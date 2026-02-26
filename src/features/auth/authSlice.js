// src/features/auth/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

// Load saved auth state from localStorage if available
const savedAuth = JSON.parse(localStorage.getItem("auth")) || {
  user: null,
  token: null,
  status: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState: savedAuth,
  reducers: {
    login: (state, action) => {
      state.user = action.payload.username;
      state.token = "demo-token"; // fake token for demo
      state.status = "succeeded";
      state.error = null;

      // Save to localStorage
      localStorage.setItem(
        "auth",
        JSON.stringify({
          user: state.user,
          token: state.token,
          status: state.status,
          error: state.error,
        })
      );
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.status = "idle";
      state.error = null;

      // Remove from localStorage
      localStorage.removeItem("auth");
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;