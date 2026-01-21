import { createSlice } from "@reduxjs/toolkit";
import { postDispatchActionAsync, getDispatchActionAsync, postInvoiceAsync, getDispatchViewAsync, getDispatchSignView, putSignDispatchAsync, deleteVerifyAsync, generateOTPAsync, generateTrueOTPAsync, fetchPreviewDataAsync } from "./DispatchAction";
import { ApiStatus } from "../jetSequence/slice";

interface DispatchState {
  isLoading: boolean;
  data: any[];
  errors: string | null;
  postIsLoading: boolean;
  postData: any | null;
  invoiceLoading: boolean;
  invoiceData: any | null;
  viewLoading: boolean;
  dataView: any;
  viewSignLoading: boolean;
  dataViewSign: any[];
  signLoading: boolean;
  dataSign: boolean;
  deleteVerify: boolean | null;
  generateOTP: boolean | null;
  generateTrueOTP: boolean | null;
  previewData: any,
  previewStatus: any,
  previewError: any,
  loadingOtp: boolean | null,
  loadingTrueOtp: boolean | null,
}

const dispatchInitialState: DispatchState = {
  isLoading: false,
  data: [],
  errors: null,
  postIsLoading: false,
  postData:null,
  invoiceLoading:false,
  invoiceData:null,
  viewLoading:false,
  dataView: {},
  viewSignLoading:false,
  dataViewSign:[],
  signLoading:false,
  dataSign:false,
  deleteVerify:true,
  generateOTP: null,
  generateTrueOTP: null,
  previewData: null,
  previewStatus: ApiStatus.ideal,
  previewError: "",
  loadingOtp: null,
  loadingTrueOtp: null
};

export const dispatchSlice = createSlice({
  name: "dispatch",
  initialState: dispatchInitialState,
  reducers: {
    resetInvoiceState: (state) => {
      state.invoiceData = null;
      state.invoiceLoading = false;
      state.errors = null;
    },
    resetGetDispatchAction: (state) => {
      state.data = [];
      state.isLoading = false;
      state.errors = null;
    },
    resetPostDispatchAction: (state) => {
      state.postData = null;
      state.postIsLoading = false;
      state.errors = null;
    },
    resetOtpAction: (state) => {
      state.generateOTP = null;
      state.generateTrueOTP = null;
      state.errors = null;
    },
    clearPreviewData: (state) => {
      state.previewData = null;
      state.previewStatus = ApiStatus.ideal;
      state.previewError = "";
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(postDispatchActionAsync.pending, (state) => {
        state.postIsLoading = true;
        state.errors = null;
      })
      .addCase(postDispatchActionAsync.fulfilled, (state, action) => {
        state.postIsLoading = false;
        state.postData = action.payload; 
      })
      .addCase(postDispatchActionAsync.rejected, (state, action) => {
        state.postIsLoading = false;
        state.errors = action.payload as string;
        state.postData = null;
      })
      .addCase(getDispatchActionAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = null;
      })
      .addCase(getDispatchActionAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(getDispatchActionAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload  as string;
        state.data = []
      })
      .addCase(postInvoiceAsync.pending, (state) => {
        state.invoiceLoading = true;
        state.errors = null;
      })
      .addCase(postInvoiceAsync.fulfilled, (state, action) => {
        state.invoiceLoading = false;
        state.invoiceData = action.payload;
      })
      .addCase(postInvoiceAsync.rejected, (state, action) => {
        state.invoiceLoading = false;
        state.errors = action.payload as string;
        state.invoiceData = null;
      })
      .addCase(getDispatchViewAsync.pending, (state) => {
        state.viewLoading = true;
        state.errors = null;
        state.dataView = {};
      })
      .addCase(getDispatchViewAsync.fulfilled, (state, action) => {
        state.viewLoading = false;
        state.dataView = action.payload; 
      })
      .addCase(getDispatchViewAsync.rejected, (state, action) => {
        state.viewLoading = false;
        state.errors = action.payload as string; 
        state.dataView = {};
      })
      .addCase(getDispatchSignView.pending, (state) => {
        state.viewSignLoading = true;
        state.errors = null;
      })
      .addCase(getDispatchSignView.fulfilled, (state, action) => {
        state.viewSignLoading = false;
        state.dataViewSign = action.payload;
      })
      .addCase(getDispatchSignView.rejected, (state, action) => {
        state.viewSignLoading = false;
        state.errors = action.payload as string;
        state.dataViewSign = [];
      })
      .addCase(putSignDispatchAsync.pending, (state) => {
        state.signLoading = true;
        state.dataSign = false;
        state.errors = null;
      })
      .addCase(putSignDispatchAsync.fulfilled, (state) => {
        state.signLoading = false;
        state.dataSign = true;
      })
      .addCase(putSignDispatchAsync.rejected, (state, action) => {
        state.signLoading = false;
        state.dataSign = false;
        state.errors = action.payload as string;
      })
      .addCase(deleteVerifyAsync.pending, (state) => {
        state.deleteVerify = false;
        state.errors = null;
      })
      .addCase(deleteVerifyAsync.fulfilled, (state, action) => {
        state.deleteVerify = action.payload;
      })
      .addCase(deleteVerifyAsync.rejected, (state, action) => {
        state.deleteVerify = false;
        state.errors = action.payload as string;
      })
      .addCase(generateOTPAsync.pending, (state) => {
        state.generateOTP = false;
        state.errors = null;
        state.loadingOtp = true;
      })
      .addCase(generateOTPAsync.fulfilled, (state) => {
        state.generateOTP = true;
        state.loadingOtp = false;
      })
      .addCase(generateOTPAsync.rejected, (state, action) => {
        state.errors = action.payload as string;
        state.generateOTP = false;
        state.loadingOtp = false;
      })
      .addCase(generateTrueOTPAsync.pending, (state) => {
        state.generateTrueOTP = false;
        state.errors = null;
        state.loadingTrueOtp = true;
      })
      .addCase(generateTrueOTPAsync.fulfilled, (state) => {
        state.generateTrueOTP = true;
        state.loadingTrueOtp = false;
      })
      .addCase(generateTrueOTPAsync.rejected, (state, action) => {
        state.generateTrueOTP = false;
        state.errors = action.payload as string;
        state.loadingTrueOtp = false;
      })
      .addCase(fetchPreviewDataAsync.pending, (state) => {
        state.previewStatus = ApiStatus.loading;
        state.previewData = null;
      })
      .addCase(fetchPreviewDataAsync.fulfilled, (state, action) => {
        state.previewData = action.payload.data;
        state.previewError = action.payload.message;
        state.previewStatus = ApiStatus.success;
      })
      .addCase(fetchPreviewDataAsync.rejected, (state, action) => {
        state.previewError = action.payload as string;
        state.previewStatus = ApiStatus.error;
        state.previewData = null;
      });
  },
});

export const { resetInvoiceState, resetGetDispatchAction, resetPostDispatchAction, resetOtpAction, clearPreviewData } = dispatchSlice.actions;
export const dispatchReducer = dispatchSlice.reducer;
