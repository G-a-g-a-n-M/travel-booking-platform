import { configureStore, createSlice } from '@reduxjs/toolkit';

const bookingSlice = createSlice({
  name: 'bookings',
  initialState: {
    history: [],
    loading: false,
    error: null,
  },
  reducers: {
    addBooking: (state, action) => {
      state.history.push(action.payload);
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { addBooking, setLoading, setError } = bookingSlice.actions;

export const store = configureStore({
  reducer: {
    bookings: bookingSlice.reducer,
  },
});
