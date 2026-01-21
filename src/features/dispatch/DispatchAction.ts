import { createAsyncThunk } from "@reduxjs/toolkit";
import { postDispatchApi, getDispatchApi, postDispatchInvoiceApi, postPaginationViewDispatchApi, postPaginationSignDispatchApi, putSignDispatchApi, getDeleteVerifyApi, postGenerateOTPApi, postGenerateTrueOTPApi, fetchPreviewDataAPI } from "./fetch_helper";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";

export const postDispatchActionAsync = createAsyncThunk(
  "dispatch/postDispatch",
  async (payload: any, { rejectWithValue }: any) => {
    try {
      const response = await postDispatchApi(payload);
      const { success, message, data }: any = response.data;
      if (success) {
        return data; 
      }else {
        showErrorMessage(message);
        return rejectWithValue(message);
      }
    } catch (error: any) {
      showErrorMessage(error.message);
      return rejectWithValue(error.message || "Please try again!");
    }
  }
);

export const getDispatchActionAsync = createAsyncThunk(
  "dispatch/getDispatch",
  async (payload: any, { rejectWithValue }: any) => {
    try {
      const response = await getDispatchApi(payload);
      const { success, message, data } = response.data;
      if (success) {
        return data;
      }else {
        showErrorMessage(message);
        return rejectWithValue(message);
      }
    } catch (error: any) {
      showErrorMessage(error.message);
      return rejectWithValue(error.message || "Please try again!");
    }
  }
);

export const postInvoiceAsync = createAsyncThunk(
  'invoice/postInvoiceData',
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await postDispatchInvoiceApi(payload);
      const {success, message, data} = response.data;
      if (success) {
        return data;
      } else {
        showErrorMessage(message);
        return rejectWithValue(message);
      }
    } catch (error: any) {
      showErrorMessage(error.message);
      return rejectWithValue(error.message || 'Please try again!');
    }
  }
);

export const getDispatchViewAsync = createAsyncThunk(
  "dispatch/getDispatchView",
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await postPaginationViewDispatchApi(payload);
      const { success, message, data } = response.data;
      if (success) {
        return data;
      } else {
        showErrorMessage(message);
        return rejectWithValue(message);
      }
    } catch (error: any) {
      showErrorMessage(error.message);
      return rejectWithValue(error.message || "Please try again!");
    }
  },
);

export const getDispatchSignView = createAsyncThunk(
  'dispatch/getDispatchSignView',
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await postPaginationSignDispatchApi(payload);
      const { success, message, data } = response.data;

      if (success) {
        return data; 
      } else {
        showErrorMessage(message);
        return rejectWithValue(message);
      }
    } catch (error: any) {
      showErrorMessage(error.message);
      return rejectWithValue(error.message || 'Please try again!');
    }
  }
);

export const putSignDispatchAsync = createAsyncThunk(
  "dispatch/putSignDispatch",
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await putSignDispatchApi(payload);
      const { success, message } = response.data;

      if (success) {
        showSuccessMessage("Action completed successfully!");
        return;
      } else {
        showErrorMessage(message);
        return rejectWithValue(message);
      }
    } catch (error: any) {
      showErrorMessage(error.message);
      return rejectWithValue(error.message || "Please try again!");
    }
  }
);

export const deleteVerifyAsync = createAsyncThunk(
  "dispatch/deleteVerify",
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await getDeleteVerifyApi(payload);
      const { success, data } = response.data;

      if (success) {
        return data;
      } else {
        return rejectWithValue("Verification deletion failed");
      }
    } catch (error: any) {
      return rejectWithValue(error.message || "Please try again!");
    }
  }
);


export const generateOTPAsync = createAsyncThunk(
  "dispatch/generateOTP",
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await postGenerateOTPApi(payload);
      const { success } = response.data;
      if (success) {
        showSuccessMessage("OTP Generated Successfully");
        return;
      } else {
        showErrorMessage("OTP generation failed");
        return rejectWithValue("OTP generation failed");
      }
    } catch (error: any) {
      showErrorMessage(error.message);
      return rejectWithValue(error.message || "Something went wrong!");
    }
  }
);

export const generateTrueOTPAsync = createAsyncThunk(
  "dispatch/generateTrueOTP",
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await postGenerateTrueOTPApi(payload);
      const { success } = response.data;

      if (success) {
        showSuccessMessage("Data added successfully!");
        return;
      } else {
        showErrorMessage("OTP expired");
        return rejectWithValue("OTP expired");
      }
    } catch (error: any) {
      showErrorMessage(error.message);
      return rejectWithValue(error.message || "Something went wrong!");
    }
  }
);

export const fetchPreviewDataAsync = createAsyncThunk(
  "dispatch/fetchPreviewDataAsync",
  async (payload: any, { rejectWithValue }) => {
    let response;
    try {
      response = await fetchPreviewDataAPI(payload);
      if (response.data.success === false) {
        throw new Error(`${response.data.message}`);
      }
      return response.data;
    } catch (error) {
      return rejectWithValue(response.data.message);
    }
  }
);