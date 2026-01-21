import { createAsyncThunk } from "@reduxjs/toolkit";
import { postMaster } from "./fetch_helper";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";

export const createMasterAsync = createAsyncThunk(
  "master/createMaster",
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await postMaster(payload);
      const {success, message, data} = response?.data;
      if (success) {
        showSuccessMessage("Master created successfully!")
        return data;
      } else {
        showErrorMessage(message);
        return rejectWithValue(message);
      }
    } catch (error: any) {
      showErrorMessage(error.message);
      return rejectWithValue(error instanceof Error ? error.message : "Unknown error");
    }
  }
);