import { createAsyncThunk } from "@reduxjs/toolkit";
import { lotReturnApi, postLotPrintApi, postLotReturnApi, postPaginationLotReturnApi } from "./fetch_helper";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";

export const getLotReturnAsync = createAsyncThunk(
    "lotReturn/getLotReturn",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await lotReturnApi(payload);
        const {success, data, message} = response?.data;
  
        if (success) {
          showSuccessMessage("Lot Return data fetched successfully!");
          return data;
        } else {
          showErrorMessage(message);
          return rejectWithValue(message || "An error occurred");
        }
      } catch (error: any) {
        showErrorMessage(error.message);
        return rejectWithValue(error instanceof Error ? error.message : "Unknown error");
      }
    }
);

export const postLotReturnAsync = createAsyncThunk(
    "lotReturn/postLotReturn",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await postLotReturnApi(payload);
        const {success, message, data} = response?.data;
        if (success) {
          showSuccessMessage(message);
          return data; 
        } else {
          showErrorMessage(message);
          return rejectWithValue(message || "Unexpected Error");
        }
      } catch (error: any) {
        showErrorMessage(error.message);
        return rejectWithValue("Please try again!");
      }
    }
);

export const fetchLotReturnViewAsync = createAsyncThunk(
    "lotReturn/fetchLotReturnView",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await postPaginationLotReturnApi(payload);
        const {success, data, message} = response?.data;
        if (success) {
          return data;
        } else {
          showErrorMessage(message);
          return rejectWithValue(message || "Unexpected Error");
        }
      } catch (error: any) {
        showErrorMessage(error.message);
        return rejectWithValue("Please try again!");
      }
    }
);

export const postLotReturnDataAsync = createAsyncThunk(
    "lotReturn/postLotReturnData",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await postLotPrintApi(payload);
        const {success, message, data} = response?.data;
  
        if (success) {
          showSuccessMessage("Lot return data posted successfully!");
          return data;
        } else {
          showErrorMessage(message);
          return rejectWithValue(message || "Unexpected Error");
        }
      } catch (error: any) {
        showErrorMessage(error.message);
        return rejectWithValue("Please try again!");
      }
    }
);