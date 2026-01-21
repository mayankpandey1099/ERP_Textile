import { createSlice } from "@reduxjs/toolkit";
import { deleteFinishMtrAsync, finishMtrAsync, postBillGenerateAsync, postFinishMtrAsync } from "./finishMeterAction";

interface FinishMtrInitialState {
  isLoading: boolean,
  data: any[],
  postsucess: boolean | null,
  deletesucess: boolean,
  errors: string,
};

const finishMtrInitialState: FinishMtrInitialState = {
  isLoading: false,
  data: [],
  postsucess: null,
  deletesucess:false,
  errors: "",
};

export const finishMtrSlice = createSlice({
  name: "finishMtr",
  initialState: finishMtrInitialState,
  reducers: {
    getFinishMtrActionEmpty: (state) => {
      state.data = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(finishMtrAsync.pending, (state) => {
        state.isLoading = true;
        state.postsucess = false;
        state.deletesucess = false;
        state.errors = "";
        state.data = [];
      })
      .addCase(finishMtrAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(finishMtrAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
        state.data = [];
      })
      .addCase(postFinishMtrAsync.pending, (state) => {
        state.postsucess = false;
      })
      .addCase(postFinishMtrAsync.fulfilled, (state, action) => {
        state.postsucess = true;
        state.data = action.payload || [];
      })
      .addCase(postFinishMtrAsync.rejected, (state, action) => {
        state.postsucess = false;
        state.errors = action.payload as string;
      })
      .addCase(postBillGenerateAsync.pending, (state) => {
        state.postsucess = false;
      })
      .addCase(postBillGenerateAsync.fulfilled, (state, action) => {
        state.postsucess = true;
        state.data = action.payload || [];
      })
      .addCase(postBillGenerateAsync.rejected, (state, action) => {
        state.postsucess = false;
        state.errors = action.payload as string;
      })
      .addCase(deleteFinishMtrAsync.pending, (state) => {
        state.deletesucess = false;
        state.errors = "";
      })
      .addCase(deleteFinishMtrAsync.fulfilled, (state) => {
        state.deletesucess = true;
      })
      .addCase(deleteFinishMtrAsync.rejected, (state, action) => {
        state.deletesucess = false;
        state.errors = action.payload as string;
      });
  },
});

export const {
  getFinishMtrActionEmpty,
} = finishMtrSlice.actions;

export const finishMtrReducer = finishMtrSlice.reducer;
