import { createAsyncThunk } from "@reduxjs/toolkit";
import { getDailyApi, getDataBoilerApi, getPaymentApi, getTotalMasterApi, getYearlyApi, postPaymentApi, postViewPaymentApi } from "./fetch_helper";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";

export const getYearlyDataAsync = createAsyncThunk(
    "dashboard/getYearlyData",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await getYearlyApi(payload);
        const {success, data, message} = response?.data;
        if ( success ) {
          return data;
        } else {
          return rejectWithValue(message || "Unexpected response structure");
        }
      } catch (error) {
        console.error("Error in getYearlyData:", error);
        return rejectWithValue("Error fetching yearly data");
      }
    }
);

export const getDailyDataAsync = createAsyncThunk(
    "dashboard/getDailyData",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await getDailyApi(payload);
        const {success, data, message} = response?.data;
        if ( success ) {
          return data;
        } else {
          return rejectWithValue(message || "Unexpected response structure");
        }
      } catch (error) {
        console.error("Error in getDailyData:", error);
        return rejectWithValue("Error fetching daily data");
      }
    }
);

export const getTotalMasterDataAsync = createAsyncThunk(
    "dashboard/getTotalMasterData",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await getTotalMasterApi(payload);
        const { success, data, message } = response?.data;
        if (success) {
          return data.lastMonthNetAmt;
        } else {
          return rejectWithValue(message || "Unexpected response structure");
        }
      } catch (error) {
        console.error("Error in getTotalMasterData:", error);
        return rejectWithValue("Error fetching total master data");
      }
    }
);

export const getBoilerDataAsync = createAsyncThunk(
    "dashboard/getBoilerData",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await getDataBoilerApi(payload);
        const { success, data, message } = response?.data;
        if (success) {
          return data;
        } else {
          return rejectWithValue(message || "Unexpected response structure");
        }
      } catch (error) {
        console.error("Error in getBoilerDataAsync:", error);
        return rejectWithValue("Error fetching boiler data");
      }
    }
);


export const getPaymentDataAsync = createAsyncThunk(
    "dashboard/getPaymentData",
    async (_, { rejectWithValue }) => {
      try {
        const response = await getPaymentApi();
        const { success, data, message } = response?.data;
        if (success) {
          return data;
        } else {
          showErrorMessage(message);
          return rejectWithValue(message || "Unexpected response structure");
        }
      } catch (error: any) {
        showErrorMessage(error.message);
        console.error("Error in getPaymentData:", error);
        return rejectWithValue("Error fetching payment data");
      }
    }
);

export const postPaymentDataAsync = createAsyncThunk(
    "dashboard/postPaymentData",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await postPaymentApi(payload);
        const { success, data, message } = response?.data;
        if (success) {
          showSuccessMessage(message);
          return data;
        } else {
          showErrorMessage(message);
          return rejectWithValue(message || "Unexpected response structure");
        }
      } catch (error: any) {
        showErrorMessage(error.message);
        console.error("Error in postPaymentData:", error);
        return rejectWithValue("Error posting payment data");
      }
    }
);

export const postViewPaymentAsync = createAsyncThunk(
    'dashboard/postViewPayment',
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await postViewPaymentApi(payload);
        const {message, success, data} = response?.data;
        if (success) {
          return data;
        } else {
          showErrorMessage(message);
          return rejectWithValue(message);
        }
      } catch (error: any) {
        showErrorMessage(error.message);
        return rejectWithValue(error);
      }
    }
);