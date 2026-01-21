import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ApiStatus } from "../jetSequence/slice";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import { invoiceApi } from "./fetch_helper";

const qualityInitialState = {
    invoice: null,
    invoiceStatus: ApiStatus.ideal,
    invoiceMessage: "",
};


export const createInvoice = createAsyncThunk(
    "jets/createInvoice",
    async (payload: any, { rejectWithValue }) => {
      let response;
      try {
        response = await invoiceApi(payload);
        if (response.data.success === false) {
          throw new Error(`${response.data.message}`);
        }
        showSuccessMessage(response.data.message as string);
        return response.data;
      } catch (error) {
        showErrorMessage(response.data.message as string);
        return rejectWithValue(response.data.message);
      }
    }
  );

export const PaymentSlice = createSlice({
    name: "payment",
    initialState: qualityInitialState,
    reducers: {
        clearInvoice: (state) => {
            state.invoice = null;
            state.invoiceStatus = ApiStatus.ideal;
            state.invoiceMessage = "";
        }
    },
    extraReducers: (builder) => {
        builder
          .addCase(createInvoice.pending, (state) => {
            state.invoiceStatus = ApiStatus.loading;
          })
          .addCase(createInvoice.fulfilled, (state, action) => {
            state.invoice = action.payload.data;
            state.invoiceMessage = action.payload.message;
            state.invoiceStatus = ApiStatus.success;
          })
          .addCase(createInvoice.rejected, (state, action) => {
            state.invoiceMessage = action.payload as string;
            state.invoiceStatus = ApiStatus.error;
          });
      }
    });


export const { clearInvoice
} = PaymentSlice.actions;

export const paymentReducer = PaymentSlice.reducer;
