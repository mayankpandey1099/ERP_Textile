import { createSlice } from '@reduxjs/toolkit';
import { loginUser, logoutUser } from './authAction';

const authInitialState = {
  data: {},
  isLoading: false,
  errors: '',
};

export const authSlice = createSlice({
  name: 'auth',
  initialState: authInitialState,
  reducers: {
    getLogout: (state, _action) => {
      state.data = {};
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.errors = '';
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
      })
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
        state.errors = "";
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
      });
  }
});

export const { getLogout } =
  authSlice.actions;


export const authReducer = authSlice.reducer;