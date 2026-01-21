import { createAsyncThunk } from "@reduxjs/toolkit";
import { postQualityCategoryApi } from "./fetch_helper";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";

export const postQualityCategoryAsync = createAsyncThunk(
    'qualityCategory/postQualityCategory',
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await postQualityCategoryApi(payload);
        const {success, message, data} = response?.data;
        if (success) {
          showSuccessMessage("Quality category created successfully");
          return data;
        } else {
          showErrorMessage(message);
          return rejectWithValue(message);
        }
      } catch (error: any) {
        showErrorMessage(error.message);
        return rejectWithValue("Error occurred while posting quality category.");
      }
    }
  );