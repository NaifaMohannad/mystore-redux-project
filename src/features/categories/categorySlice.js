import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async fetch categories from fakestoreapi
export const fetchCategories = createAsyncThunk(
  "categories/fetchCategories",
  async () => {
    const response = await fetch("https://fakestoreapi.com/products/categories");
    const data = await response.json();
    return data;
  }
);

const initialState = {
  items: [],            // list of all categories
  selectedCategory: null, // currently selected category for filtering
  status: "idle",
  error: null,
};

const categorySlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    // Action to set the currently selected category
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

// Export the action to use in Home.jsx
export const { setSelectedCategory } = categorySlice.actions;

// Export the reducer
export default categorySlice.reducer;