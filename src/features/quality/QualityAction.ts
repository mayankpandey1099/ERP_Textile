import { createAsyncThunk } from "@reduxjs/toolkit";
import { getPartyNameApi, getQualityCategoryNameApi, postQualityApi, postQualityViewApi, putQualityApiData } from "./fetch_helper";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";

export const postQualityAsync = createAsyncThunk(
    'quality/postQuality',
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await postQualityApi(payload);
        const { success, message } = response.data;
        if (success) {
          showSuccessMessage(message || "Quality created Successfully");
          return null;
        } else {
          showErrorMessage(message);
          return rejectWithValue(message);
        }
      } catch (error: any) {
        showErrorMessage(error.message);
        return rejectWithValue(error.message || 'Something went wrong');
      }
    }
);

export const getPartyNameAsync = createAsyncThunk(
  'quality/getPartyName',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getPartyNameApi();
      const {success, message, data } = response.data;
      if (success) {
        return data;
      } else {
        showErrorMessage(message);
        return rejectWithValue(message || 'Failed to fetch party names');
      }
    } catch (error: any) {
      showErrorMessage(error.message);
      return rejectWithValue(error.message || 'Something went wrong');
    }
  }
);

export const getQualityCategoryNameAsync = createAsyncThunk(
  'quality/getQualityCategoryName',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getQualityCategoryNameApi();
      const { success, message, data } = response.data;
      if (success) {
        return data; 
      } else {
        showErrorMessage(message);
        return rejectWithValue(message || 'Failed to fetch quality category names');
      }
    } catch (error: any) {
      showErrorMessage(error.message);
      return rejectWithValue(error.message || 'Something went wrong');
    }
  }
);

export const postQualityViewAsync = createAsyncThunk(
  'quality/postQualityView',
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await postQualityViewApi(payload);
      const {success, message, data} = response.data;
      if (success) {
        return data;
      } else {
        showErrorMessage(message);
        return rejectWithValue(message || 'An error occurred');
      }
    } catch (error: any) {
      showErrorMessage(error.message);
      return rejectWithValue(error.message || 'Something went wrong');
    }
  }
);

export const putQualityAsync = createAsyncThunk(
  'quality/putQuality',
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await putQualityApiData(payload);
      const {success, message, data} = response.data;
      if (success) {
        showSuccessMessage(message);
        return data; 
      } else {
        showErrorMessage(message);
        return rejectWithValue(message || 'An error occurred');
      }
    } catch (error: any) {
      showErrorMessage(error.message);
      return rejectWithValue(error.message || 'Something went wrong');
    }
  }
);