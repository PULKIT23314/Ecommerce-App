import { createSlice } from '@reduxjs/toolkit';

const darkMode = localStorage.getItem('darkMode') === 'true';
if (darkMode) document.documentElement.classList.add('dark');

const uiSlice = createSlice({
  name: 'ui',
  initialState: { darkMode, loading: false, error: null },
  reducers: {
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
      localStorage.setItem('darkMode', state.darkMode);
      if (state.darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
    setLoading(state, action) { state.loading = action.payload; },
    setError(state, action) { state.error = action.payload; },
    clearError(state) { state.error = null; },
  },
});

export const { toggleDarkMode, setLoading, setError, clearError } = uiSlice.actions;
export default uiSlice.reducer;
