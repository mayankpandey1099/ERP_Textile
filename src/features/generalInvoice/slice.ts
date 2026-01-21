import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ApiStatus } from "../jetSequence/slice";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import { fetchInvoiceCategoryApi, invoiceApi } from "./fetch_helper";

const initialState = {
    invoice: null,
    invoiceStatus: ApiStatus.ideal,
    invoiceMessage: "",
    invoiceCategory: [],
    invoiceCategoryStatus: ApiStatus.ideal,
    invoiceCategoryMessage: "",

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

  export const fetchInvoiceCategory = createAsyncThunk(
    "jets/fetchInvoiceCategory",
    async (_, { rejectWithValue }) => {
      let response;
      try {
        response = await fetchInvoiceCategoryApi();
        if (response.data.success === false) {
          throw new Error(`${response.data.message}`);
        }
        return response.data;
      } catch (error) {
        showErrorMessage(response.data.message as string);
        return rejectWithValue(response.data.message);
      }
    }
  );

export const GeneralInvoiceSlice = createSlice({
    name: "generalInvoice",
    initialState,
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
        builder
          .addCase(fetchInvoiceCategory.pending, (state) => {
            state.invoiceCategoryStatus = ApiStatus.loading;
          })
          .addCase(fetchInvoiceCategory.fulfilled, (state, action) => {
            state.invoiceCategory = action.payload.data;
            state.invoiceCategoryMessage = action.payload.message;
            state.invoiceCategoryStatus = ApiStatus.success;
          })
          .addCase(fetchInvoiceCategory.rejected, (state, action) => {
            state.invoiceCategoryMessage = action.payload as string;
            state.invoiceCategoryStatus = ApiStatus.error;
          });
      }
    });


export const { clearInvoice
} = GeneralInvoiceSlice.actions;

export const generalInvoiceReducer = GeneralInvoiceSlice.reducer;
