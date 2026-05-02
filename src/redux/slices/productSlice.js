import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchAllProducts } from '@/services/api';

export const getProducts = createAsyncThunk('products/getProducts', async (_, { rejectWithValue }) => {
  try {
    const data = await fetchAllProducts();
    return data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    filtered: [],
    categories: [],
    status: 'idle',
    error: null,
    searchQuery: '',
    selectedCategory: '',
    priceRange: [0, 1000],
    sortBy: '',
    currentPage: 1,
    itemsPerPage: 8,
  },
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setCategory(state, action) {
      state.selectedCategory = action.payload;
      state.currentPage = 1;
    },
    setPriceRange(state, action) {
      state.priceRange = action.payload;
      state.currentPage = 1;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state) => { state.status = 'loading'; })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
        const cats = [...new Set(action.payload.map((p) => p.category))];
        state.categories = cats;
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { setSearchQuery, setCategory, setPriceRange, setSortBy, setCurrentPage } = productSlice.actions;
export default productSlice.reducer;
