import { createAsyncThunk } from "@reduxjs/toolkit";
import { getQualityNameCode, postGstReqistrationApi, postInwardApi, postlegureApi, postlegureSummaryApi, postPendingApi, postSalesApi } from "./fetch_helper";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";

export const reportSalesAsync = createAsyncThunk(
    'report/fetchReport',
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await postSalesApi(payload);
        const {success, message, data} = response?.data;
        if (success) {
          showSuccessMessage("Data found Successfully");
          return data;
        } else {
          showErrorMessage(message);
          return rejectWithValue(message)
        }
      } catch (e: any) {
        showErrorMessage(e.message);
        return rejectWithValue('Unexpected error occurred');
      }
    }
);


export const reportInwardAsync = createAsyncThunk(
    'report/fetchInwardReport',
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await postInwardApi(payload);
        const {success, message, data} = response?.data;
        if (success) {
          showSuccessMessage("Data found Successfully");
          return data; 
        } else {
          showErrorMessage(message);
          return rejectWithValue(message);
        }
      } catch (e: any) {
        showErrorMessage(e.message);
        return rejectWithValue('Unexpected error occurred');
      }
    }
);

export const fetchLegureSummaryAsync = createAsyncThunk(
    'report/fetchLegureSummary',
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await postlegureSummaryApi(payload);
        const{success, message, data} = response?.data;
        if (success) {
          showSuccessMessage("Data found Successfully");
          return data; 
        } else {
          showErrorMessage(message);
          return rejectWithValue(message);
        }
      } catch (e: any) {
        showErrorMessage(e.message);
        return rejectWithValue('Unexpected error occurred');
      }
    }
);

export const fetchLegureAsync = createAsyncThunk(
    'report/fetchLegure',
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await postlegureApi(payload);
        const {success, message, data} = response?.data;
        if (success) {
          showSuccessMessage("Data found Successfully");
          return data; 
        } else {
          showErrorMessage(message);
          return rejectWithValue(message); 
        }
      } catch (e: any) {
        showErrorMessage(e.message);
        return rejectWithValue('An unexpected error occurred');
      }
    }
);

export const fetchGstRegistrationAsync = createAsyncThunk(
    'report/fetchGstRegistration',
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await postGstReqistrationApi(payload);
        const {success, data, message} = response?.data;
        if (success) {
          showSuccessMessage(message);
          return data; 
        } else {
          showErrorMessage(message);
          return rejectWithValue(message);
        }
      } catch (e: any) {
        showErrorMessage(e.message);
        return rejectWithValue('An unexpected error occurred');
      }
    }
);

export const fetchPendingReportAsync = createAsyncThunk(
    'report/fetchPendingReport',
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await postPendingApi(payload);
        const {success, data, message} = response?.data;
        if (success) {
          showSuccessMessage(message);
          return data;
        } else {
          showErrorMessage(message);
          return rejectWithValue(message); 
        }
      } catch (e: any) {
        showErrorMessage(e.message);
        return rejectWithValue('An unexpected error occurred');
      }
    }
);

export const fetchQualityCodeAsync = createAsyncThunk(
    'report/fetchQualityCode',
    async (_, { rejectWithValue }) => {
      try {
        const response = await getQualityNameCode();
        const{success, data, message} = response?.data;
        if (success) {
          return data; 
        } else {
           return rejectWithValue(message); 
        }
      } catch (e) {
        return rejectWithValue('An unexpected error occurred');
      }
    }
);