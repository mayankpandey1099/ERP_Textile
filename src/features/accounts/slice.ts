import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getBankDataApi, getBankEntryViewApi, getDepartmentDataApi, getExpenseDataApi, postBankDataApi, postBankEntryViewApi, postDepartmentDataApi, postExpenseDataApi } from "./fetch_helper";

interface AccountState {
  bankEntryData: any[];
  bankData: any[];
  isLoading: boolean;
  errors: string;
  bankError: string;
  successMessage: string;
  departmentData: any[];
  expenseData: any[];
  data: boolean;
  isData: boolean;
}

const accountInitialState: AccountState = {
  bankEntryData: [],
  bankData: [],
  isLoading: false,
  bankError: '',
  errors: '',
  successMessage: '',
  departmentData: [],
  expenseData: [],
  data: false,
  isData: false,
}

export const getBankDataAsync = createAsyncThunk(
  "/account/getBankDataAsync",
  async (_, { rejectWithValue }) => {
      let response;
      try {
          response = await getBankDataApi();
          const {success, data, message} = response?.data;
          if (!success) {
              return rejectWithValue(message);
          }
          return data;
      } catch (error: any) {
          return rejectWithValue(error.message);
      }
  },
);

export const postBankDataAsync = createAsyncThunk(
  "/account/postBankDataAsync",
  async (payload: any, { rejectWithValue }) => {
      let response;
      try {
          response = await postBankDataApi(payload);
          const {success, message} = response?.data;
          if (!success) {
              return rejectWithValue(message);
          }
          return message;
      } catch (error: any) {
          return rejectWithValue(error.message);
      }
  },
);

export const getBankEntryView = createAsyncThunk(
    "/account/bank-entry/getBankEntryView",
    async (payload: any, { rejectWithValue }) => {
        let response;
        try {
            response = await getBankEntryViewApi(payload);
            const {success, data, message} = response?.data;
            if (!success) {
                return rejectWithValue(message);
            }
            return data;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    },
);

export const postBankEntryView = createAsyncThunk(
    "/account/bank-entry/postBankEntryView",
    async (payload: any, { rejectWithValue }) => {
        let response;
        try {
            response = await postBankEntryViewApi(payload);
            const {success, message} = response?.data;
            if (!success) {
                return rejectWithValue(message);
            }
            return message;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    },
);

export const getDepartmentDataAsync = createAsyncThunk(
  "/account/getDepartmentDataAsync",
  async (_, { rejectWithValue }) => {
      let response;
      try {
          response = await getDepartmentDataApi();
          const {success, data, message} = response?.data;
          if (!success) {
              return rejectWithValue(message);
          }
          return data;
      } catch (error: any) {
          return rejectWithValue(error.message);
      }
  },
);

export const postDepartmentDataAsync = createAsyncThunk(
  "/account/postDepartmentDataAsync",
  async (payload: any, { rejectWithValue }) => {
      let response;
      try {
          response = await postDepartmentDataApi(payload);
          const {success, message} = response?.data;
          if (!success) {
              return rejectWithValue(message);
          }
          return message;
      } catch (error: any) {
          return rejectWithValue(error.message);
      }
  },
);

export const getExpenseDataAsync = createAsyncThunk(
  "/account/getExpenseDataAsync",
  async (payload: any, { rejectWithValue }) => {
      let response;
      try {
          response = await getExpenseDataApi(payload);
          const {success, data, message} = response?.data;
          if (!success) {
              return rejectWithValue(message);
          }
          return data;
      } catch (error: any) {
          return rejectWithValue(error.message);
      }
  },
);

export const postExpenseDataAsync = createAsyncThunk(
  "/account/postExpenseDataAsync",
  async (payload: any, { rejectWithValue }) => {
      let response;
      try {
          response = await postExpenseDataApi(payload);
          const {success, message} = response?.data;
          if (!success) {
              return rejectWithValue(message);
          }
          return message;
      } catch (error: any) {
          return rejectWithValue(error.message);
      }
  },
);

export const accountSlice = createSlice({
  name: "account",
  initialState: accountInitialState,
  reducers: {
    clearSuccessMessage: (state) => {
      state.successMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getBankDataAsync.pending, (state) => {
        state.isLoading = true;
        state.bankError = "";
        state.bankData = [];
      })
      .addCase(getBankDataAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bankData = action.payload;
      })
      .addCase(getBankDataAsync.rejected, (state, action) => {
        state.bankData = [];
        state.isLoading = false;
        state.bankError = action.payload as string;
      })
      .addCase(postBankDataAsync.pending, (state) => {
        state.isLoading = true;
        state.bankError = "";
        state.data = false;
        state.successMessage = '';
      })
      .addCase(postBankDataAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.successMessage = action.payload;
        state.data = true;
      })
      .addCase(postBankDataAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.bankError = action.payload as string;
        state.data = false;
      })
      .addCase(getBankEntryView.pending, (state) => {
        state.isLoading = true;
        state.errors = "";
      })
      .addCase(getBankEntryView.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bankEntryData = action.payload;
      })
      .addCase(getBankEntryView.rejected, (state, action) => {
        state.bankEntryData = [];
        state.isLoading = false;
        state.errors = action.payload as string;
      })
      .addCase(postBankEntryView.pending, (state) => {
        state.isLoading = true;
        state.errors = "";
        state.isData = false;
        state.successMessage = '';
      })
      .addCase(postBankEntryView.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isData = true;
        state.successMessage = action.payload as string;
      })
      .addCase(postBankEntryView.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
        state.isData = false;
      })
      .addCase(getDepartmentDataAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = "";
        state.departmentData = [];
      })
      .addCase(getDepartmentDataAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.departmentData = action.payload;
      })
      .addCase(getDepartmentDataAsync.rejected, (state, action) => {
        state.departmentData = [];
        state.isLoading = false;
        state.errors = action.payload as string;
      })
      .addCase(postDepartmentDataAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = "";
        state.isData = false;
        state.successMessage = '';
      })
      .addCase(postDepartmentDataAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isData = true;
        state.successMessage = action.payload as string;
      })
      .addCase(postDepartmentDataAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
        state.isData = false;
      })
      .addCase(getExpenseDataAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = "";
        state.expenseData = [];
      })
      .addCase(getExpenseDataAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.expenseData = action.payload;
      })
      .addCase(getExpenseDataAsync.rejected, (state, action) => {
        state.expenseData = [];
        state.isLoading = false;
        state.errors = action.payload as string;
      })
      .addCase(postExpenseDataAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = "";
        state.isData = false;
        state.successMessage = '';
      })
      .addCase(postExpenseDataAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isData = true;
        state.successMessage = action.payload as string;
      })
      .addCase(postExpenseDataAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
        state.isData = false;
      })
  },
});

export const { clearSuccessMessage } = accountSlice.actions;

export const accountReducer = accountSlice.reducer;