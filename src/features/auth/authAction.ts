import { createAsyncThunk } from "@reduxjs/toolkit";
import { postLoginApi, postLogoutApi } from "./fetch_helper";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";

export const loginUser = createAsyncThunk<
  any, 
  any, 
  { rejectValue: string }
>("auth/loginUser", async (payload, { rejectWithValue }) => {
  try {
    const response = await postLoginApi(payload);
    const {success, message, data} = response?.data;
    if (success) {
      showSuccessMessage("Successfully login");
      return data;
    } else {
      showErrorMessage(message);
      return rejectWithValue(message);
    }
  } catch (e: any) {
    showErrorMessage(e.message);
    return rejectWithValue(e.message || "An error occurred");
  }
});

export const logoutUser = createAsyncThunk<
  void, 
  any,
  { rejectValue: string }
>("auth/logoutUser", async (payload, { rejectWithValue }) => {
  try {
    const response = await postLogoutApi(payload);
    const {success, message} = response?.data;

    if ( success ) {
      showSuccessMessage(message);
      console.log("Successfully logged out");
    } else {
      showErrorMessage(message);
      return rejectWithValue(message || "Unexpected response structure");
    }
  } catch (e: any) {
    showErrorMessage(e.message);
    console.error("Logout failed:", e);
    return rejectWithValue("Logout failed");
  }
});