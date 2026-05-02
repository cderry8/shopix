"use client";

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Initial state can be empty or with basic structure
  loading: false,
  error: null,
};

const initialSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setLoading, setError, clearError } = initialSlice.actions;
export default initialSlice.reducer;
