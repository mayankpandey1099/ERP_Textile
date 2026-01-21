import { createAsyncThunk } from "@reduxjs/toolkit";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import { getAddressByPartyIdApi, getMasterQualityApi, getPartyByIdDataApi, postPartyApi, postPartyViewApi, putPartyDataApi } from "./fetch_helper";

export const postPartyAsync = createAsyncThunk(
    'party/postParty',
    async (payload: any, { rejectWithValue }) => {
      try {
        const response = await postPartyApi(payload);
        const { success, data, message }: any = response.data;
        if (success) {
          showSuccessMessage("Party created successfully!");
          return data;
        } else {
          showErrorMessage(message);
          return rejectWithValue(message);
        }
      } catch (error: any) {
        showErrorMessage(error.message);
        return rejectWithValue("Error occurred while posting party.");
      }
    }
);

export const getMasterAsync = createAsyncThunk(
    'party/getMaster',
    async (_, { rejectWithValue }) => {
      try {
        const response = await getMasterQualityApi();
        const {success, data, message} = response?.data;
        if (success) {
          return data;
        } else {
          return rejectWithValue(message || 'Failed to fetch master data');
        }
      } catch (error) {
        return rejectWithValue('Error occurred while fetching master data');
      }
    }
);

export const getPartyByIdAsync = createAsyncThunk(
    'party/getPartyById',
    async (partyId: any, { rejectWithValue }) => {
      try {
        const response = await getPartyByIdDataApi(partyId);
        const { success, data, message } = response?.data;
        if (success) {
          return data; 
        } else {
          showErrorMessage(message);
          return rejectWithValue(message || 'Failed to fetch party data');
        }
      } catch (error) {
        return rejectWithValue('Error fetching party data');
      }
    }
);

export const putPartyAsync = createAsyncThunk(
    'party/putParty',
    async (partyData: any, { rejectWithValue }) => {
      try {
        const response = await putPartyDataApi(partyData);
        const {success, message} = response?.data;
        if (success) {
          showSuccessMessage("Party edited successfully");
          return true;
        } else {
          showErrorMessage(message);
          return rejectWithValue(message);
        }
      } catch (error: any) {
        showErrorMessage(error.message);
        return rejectWithValue("Error updating party");
      }
    }
);

export const postPartyViewAsync = createAsyncThunk(
    'party/postPartyView',
    async (partyData: any, { rejectWithValue }) => {
      try {
        const response = await postPartyViewApi(partyData);
        const {success, data, message } = response?.data;
        if (success) {
          return data;
        } else {
          showErrorMessage(message);
          return rejectWithValue(message || "Unexpected error occurred");
        }
      } catch (error: any) {
        showErrorMessage(error.message);
        return rejectWithValue("Error fetching party view");
      }
    }
);

export const getAddressByPartyIdAsync = createAsyncThunk(
  'party/address',
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await getAddressByPartyIdApi(payload);
      const {success, data, message } = response?.data;
      if (success) {
        const  partyAddress = data.partyAddress.map(({ addressLine1, addressLine2, city, state, pinCode }: any) => 
          `${addressLine1}, ${addressLine2}, ${city}, ${state}, ${pinCode}`
      );
        return {...data, partyAddress};
      } else {
        return rejectWithValue(message || "Unexpected error occurred");
      }
    } catch (error) {
      return rejectWithValue("Error fetching party view");
    }
  }
);
