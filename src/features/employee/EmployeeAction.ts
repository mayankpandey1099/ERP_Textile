import { createAsyncThunk } from "@reduxjs/toolkit";
import { getDepartmentApi, getDesignationById, getSubdepartmentById, getUrlImage, postEmployee, postPaginationEmployeeApi } from "./fetch_helper";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";

export const postEmployeeDataAsync = createAsyncThunk(
    "employee/postEmployee",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await postEmployee(payload);
        const { success, message, data } = response.data;
        if(!success){
          showErrorMessage(message);
          return rejectWithValue(message);
        }
        showSuccessMessage("Employee Data created Successfully!");
        return data;
      } catch (error: any) {
        showErrorMessage(error.message);
        return rejectWithValue(error.message);
      }
    }
);

export const postUploadImageEmployeeAsync = createAsyncThunk(
    "employee/getUploadImageEmp",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await getUrlImage(payload);
        const {data} = response;
        if (!data || typeof data !== "string") {
          return rejectWithValue("Unexpected response structure");
        }
        return data;
      } catch (error: any) {
        return rejectWithValue(error.message);
      }
    }
);

export const postUploadImageFront = createAsyncThunk(
    "employee/getUploadImageFront",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await getUrlImage(payload);
        const {data} = response;
        if (!data || typeof data !== "string"){
          return rejectWithValue("Unexpected response structure");
        }
        return data;
      } catch (error: any) {
        return rejectWithValue(error.message);
      }
    }
);

export const postUploadImageBack = createAsyncThunk(
    "employee/getUploadImageBack",
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await getUrlImage(payload);
        const {data} = response;
        if (!data || typeof data !== "string"){
          return rejectWithValue("Unexpected response structure");
        }
        return data;
      } catch (error: any) {
        return rejectWithValue(error.message);
      }
    }
);

export const getDepartmentData = createAsyncThunk(
  "employee/fetchDepartmentData",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getDepartmentApi();
      const {success, message, data} = response?.data;
      if (success) {
        return data;
      } else {
        showErrorMessage(message);
        return rejectWithValue(message);
      }
    } catch (error: any) {
      showErrorMessage(error.message);
      return rejectWithValue(error.message);
    }
  }
);

export const getDesignationByIdAsync = createAsyncThunk(
  "employee/fetchDesignationById",
  async (id: any, { rejectWithValue }) => {
    try {
      const response = await getDesignationById(id);
      const {success, message, data} = response?.data;
      if (success) {
        return data;
      } else {
        return rejectWithValue(message || "Failed to fetch designation");
      }
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const getSubdepartmentByIdAsync = createAsyncThunk(
  "employee/fetchSubdepartmentById",
  async (id:any, { rejectWithValue }) => {
    try {
      const response = await getSubdepartmentById(id);
      const {success, data, message} = response?.data;
      if (success) {
        return data;
      } else {
        return rejectWithValue(message || "Failed to fetch subdepartment");
      }
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const employeeFunctionViewAsync = createAsyncThunk(
  "employee/fetchEmployeeView",
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await postPaginationEmployeeApi(payload);
      const {message, success, data} = response?.data;
      if (success) {
        return data;
      } else {
        showErrorMessage(message);
        return rejectWithValue(message);
      }
    } catch (error: any) {
      showErrorMessage(error.message);
      return rejectWithValue(error.message);
    }
  }
);