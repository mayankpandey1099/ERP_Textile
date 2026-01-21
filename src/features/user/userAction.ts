import { createAsyncThunk } from "@reduxjs/toolkit";
import { employeeIdApi, permissionApi, permissionNameApi, postUser } from "./fetch_helper";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";

export const getEmployeeIdAsync = createAsyncThunk<
  any,
  { payload: any },
  { rejectValue: string }
>("user/getEmployeeId", async (actions, { rejectWithValue }) => {
  try {
    const response = await employeeIdApi(actions.payload);
    const {success, message} = response?.data;

    if (success) {
      return null;
    } else {
      showErrorMessage(message);
      return rejectWithValue( message || "Failed to fetch employee ID");
    }
  } catch (e: any) {
    showErrorMessage(e.message);
    return rejectWithValue(e.message || "An error occurred");
  }
});

export const createUserAsync = createAsyncThunk<
  any,
  { payload: any },
  { rejectValue: string }
>("user/createUser", async (actions, { rejectWithValue }) => {
  try {
    const response = await postUser(actions.payload);
    const {success, message} = response?.data;
    if (success) {
      showSuccessMessage(message);
      return null;
    } else {
      showErrorMessage(message);
      return rejectWithValue(message || "Failed to create user");
    }
  } catch (e: any) {
    showErrorMessage(e.message);
    return rejectWithValue(e.message || "An error occurred");
  }
});

export const permissionNameActionAsync = createAsyncThunk<
  any[],
  void,
  { rejectValue: string }
>("user/fetchPermissionNames", async (_, { rejectWithValue }) => {
  try {
    const response = await permissionNameApi();
    const {message, success, data} = response?.data; 
    if (success) {
      return data;
    } else {
      showErrorMessage(message);
      return rejectWithValue(message || "Failed to fetch permission names");
    }
  } catch (e: any) {
    showErrorMessage(e.message);
    return rejectWithValue(e.message || "An error occurred");
  }
});

export const permissionNameByIdActionAsync = createAsyncThunk<
  any,
  number,
  { rejectValue: string }
>("user/fetchPermissionById", async (id, { rejectWithValue }) => {
  try {
    const response = await permissionApi(id);
    const {success, message, data} = response?.data;

    if (success){
      return data;
    } else {
      showErrorMessage(message);
      return rejectWithValue(message || "Failed to fetch permission details");
    }
  } catch (e: any) {
    showErrorMessage(e.message);
    return rejectWithValue(e.message || "An error occurred");
  }
});