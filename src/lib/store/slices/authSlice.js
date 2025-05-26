// lib/store/slices/authSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    updateUser: (state, action) => {
      console.log('Auth Slice - updateUser called with:', action.payload);
      // Handle your API response structure
      state.user = action.payload;
      state.token = action.payload.data.access_token;
      state.isAuthenticated = true;
      console.log('Auth Slice - Updated state:', {
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated
      });
    },
    clearUser: (state) => {
       console.log('Auth Slice - clearUser called');
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      // Also clear localStorage
      if (typeof window !== 'undefined') {
        localStorage.removeItem("dummy_user");
        console.log('Auth Slice - localStorage cleared');
      }
      console.log('Auth Slice - State cleared');
    }
  }
});

export const { updateUser, clearUser } = authSlice.actions;
export default authSlice.reducer;