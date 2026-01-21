import { createAsyncThunk } from "@reduxjs/toolkit";
import { deleteFinishMtrApi, finishMtrApi, postBillGenerateApi, postFinishMtrApi } from "./fetch_helper";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";

export const finishMtrAsync = createAsyncThunk<
  any, 
  any, 
  { rejectValue: string }
>("finishMtr/finishMtrAsync", async (payload, { rejectWithValue }) => {
  try {
    const response = await finishMtrApi(payload);
    const {data, message, success} = response?.data;
    if (success) {
      showSuccessMessage(message || "Operation successful")
      return data;
    } else {
      showErrorMessage(message);
      return rejectWithValue(message);
    }
  } catch (e: any) {
    showErrorMessage(e.message);
    console.error("Finish MTR failed:", e);
    return rejectWithValue("Please try again!");
  }
});

export const postFinishMtrAsync = createAsyncThunk<
  any, 
  any,
  { rejectValue: string }
>("finishMtr/postFinishMtrAsync", async (payload, { rejectWithValue }) => {
  try {
    const response = await postFinishMtrApi(payload);
    const {message, success, data} = response?.data;
    if ( success ) {
      showSuccessMessage(message);
      return data;
    } else {
      showErrorMessage(message);
      console.error("Unexpected response structure:", response);
      return rejectWithValue(message);
    }
  } catch (e: any) {
    showErrorMessage(e.message);
    console.error("Post Finish MTR failed:", e);
    return rejectWithValue("Please try again!");
  }
});

export const postBillGenerateAsync = createAsyncThunk<
  any, 
  any,
  { rejectValue: string }
>("finishMtr/postBillGenerateAsync", async (payload, { rejectWithValue }) => {
  try {
    const response = await postBillGenerateApi(payload);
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
    console.error("Post Bill Generate failed:", e);
    return rejectWithValue("Please try again!");
  }
});

export const deleteFinishMtrAsync = createAsyncThunk<
  any, 
  any,
  { rejectValue: string }
>("finishMtr/deleteFinishMtrAsync", async (payload, { rejectWithValue }) => {
  try {
    const response = await deleteFinishMtrApi(payload);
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
    console.error("Delete Finish Mtr failed:", e);
    return rejectWithValue("Please try again!");
  }
});