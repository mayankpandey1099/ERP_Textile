import { createAsyncThunk } from "@reduxjs/toolkit";
import { greigeInwardDivideApi, greigeInwardEditData, greigeInwardLotNumberApi, greigeInwardPrintApi, greigeInwardPrintJobCard, greigeInwardPutApiData, greigeInwardVerifyApi, greigeInwardViewApi, qualityBYPartyIdApi } from "./fetch_helper";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";

export const getStockDivideAsync = createAsyncThunk<
  any, 
  any, 
  { rejectValue: string }
>("stock/getStockDivideAsync", async (payload, { rejectWithValue }) => {
  try {
    const response = await greigeInwardDivideApi(payload);
    const {message, success, data} = response?.data;
    if ( success ) {
      showSuccessMessage(message);
      return data;
    } else {
      showErrorMessage(message);
      return rejectWithValue(message);
    }
  } catch (e: any) {
    showErrorMessage(e.message);
    console.error("Stock Divide failed:", e);
    return rejectWithValue("Please try again!");
  }
});

export const getStockPrintAsync = createAsyncThunk<
  any, 
  any, 
  { rejectValue: string }
>("stock/getStockPrintAsync", async (payload, { rejectWithValue }) => {
  try {
    const response = await greigeInwardPrintApi(payload);
    const {message, success, data} = response?.data;
    if ( success ) {
      showSuccessMessage(message);
      return data;
    } else {
      showErrorMessage(message);
      return rejectWithValue(message);
    }
  } catch (e: any) {
    showErrorMessage(e.message);
    console.error("Stock Print failed:", e);
    return rejectWithValue("Please try again!");
  }
});

export const getStockVerifyAsync = createAsyncThunk<
  any, 
  any,
  { rejectValue: string }
>("stock/getStockVerifyAsync", async (payload, { rejectWithValue }) => {
  try {
    const response = await greigeInwardVerifyApi(payload);
    const {message, success, data} = response?.data;
    if ( success ) {
      return data;
    } else {
      showErrorMessage(message);
      return rejectWithValue(message);
    }
  } catch (e: any) {
    showErrorMessage(e.message);
    console.error("Stock Verify failed:", e);
    return rejectWithValue("Please try again!");
  }
});

export const getQualityNameAsync = createAsyncThunk<
  any, 
  any, 
  { rejectValue: string }
>("stock/getQualityNameAsync", async (payload, { rejectWithValue }) => {
  try {
    const response = await qualityBYPartyIdApi(payload);
    const {message, success, data} = response?.data;
    if ( success ) {
      return data;
    } else {
      return rejectWithValue(message);
    }
  } catch (e) {
    console.error("Quality Name fetch failed:", e);
    return rejectWithValue("Please try again!");
  }
});


export const getLotNumberDataAsync = createAsyncThunk(
    "stock/getLotNumberData",
    async (_, { rejectWithValue }) => {
      try {
        const response = await greigeInwardLotNumberApi();
        const {message, success, data} = response?.data;
        if ( success ) {
          return data;
        } else {
          return rejectWithValue(message);
        }
      } catch (error) {
        console.error("Error in fetchLotNumberData:", error);
        return rejectWithValue("Error fetching lot number data");
      }
    }
);

export const getStockViewDataAsync = createAsyncThunk(
    "stock/getStockViewData",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await greigeInwardViewApi(payload);
        const {message, success, data} = response?.data;
      if ( success ) {
        return data;
      } else {
        showErrorMessage(message);
        return rejectWithValue(message);
      }
    } catch (error: any) {
        showErrorMessage(error.message);
        console.error("Error in fetchStockViewData:", error);
        return rejectWithValue("Error fetching stock view data");
      }
    }
);

export const putStockBatchData = createAsyncThunk(
    "stock/putStockBatchData",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await greigeInwardPutApiData(payload);
        const {success, message } = response?.data;
        if (success) {
          showSuccessMessage(message || "Stock edited successfully");
          return true;
        } else {
          showErrorMessage(message);
          return rejectWithValue(message || "Unexpected response structure");
        }
      } catch (error: any) {
        showErrorMessage(error.message);
        console.error("Error in putStockBatchData:", error);
        return rejectWithValue("Error editing stock");
      }
    }
);

export const editStockDataAsync = createAsyncThunk(
    "stock/editStockData",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await greigeInwardEditData(payload);
        const {data} = response;
        if (! data) {
          return rejectWithValue("Unexpected response structure");
        }
        return data;
      } catch (error) {
        console.error("Error in editStockData:", error);
        return rejectWithValue("Error editing stock");
      }
    }
);

export const printJobCardByLotNo = createAsyncThunk(
    "stock/printJobCardByLotNo",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await greigeInwardPrintJobCard(payload);
        const {message, data, success} = response?.data;
        
        if ( success ) {
          showSuccessMessage(message);
          return data;
        } else {
          showErrorMessage(message);
          return rejectWithValue(message || "Unexpected response structure");
        }
      } catch (error: any) {
        showErrorMessage(error.message);
        console.error("Error in printJobCardByLotNo:", error);
        return rejectWithValue("Error printing job card");
      }
    }
);
  