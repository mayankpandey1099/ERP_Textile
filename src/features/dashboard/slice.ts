import { createSlice } from "@reduxjs/toolkit";
import { getBoilerDataAsync, getDailyDataAsync, getPaymentDataAsync, getTotalMasterDataAsync, getYearlyDataAsync, postPaymentDataAsync, postViewPaymentAsync } from "./dasboardAction";

const dashboardInitialState = {
  boilerData: [],
  isLoading: false,
  errors: "",
  yearlyLoading: false,
  yearlyData: [],
  dailyLoading: false,
  dailyData: [],
  totalMasterLoading: false,
  totalMasterData: [],
  tableData: [],
  tableStatus: true,
  tableDataViewLoading:false,
  tableDataView:[]
};

export const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: dashboardInitialState,
  reducers:{ 
  },
  extraReducers: (builder)=>{
    builder
       .addCase(getYearlyDataAsync.pending, (state) => {
        state.yearlyLoading = true;
        state.yearlyData = [];
        state.errors = "";
      })
      .addCase(getYearlyDataAsync.fulfilled, (state, action) => {
        state.yearlyLoading = false;
        state.yearlyData = action.payload;
      })
      .addCase(getYearlyDataAsync.rejected, (state, action) => {
        state.yearlyLoading = false;
        state.yearlyData = [];
        state.errors = action.payload as string;
      })
      .addCase(getDailyDataAsync.pending, (state) => {
        state.dailyLoading = true;
        state.dailyData = [];
        state.errors = "";
      })
      .addCase(getDailyDataAsync.fulfilled, (state, action) => {
        state.dailyLoading = false;
        state.dailyData = action.payload;
      })
      .addCase(getDailyDataAsync.rejected, (state, action) => {
        state.dailyLoading = false;
        state.dailyData = [];
        state.errors = action.payload as string;
      })
      .addCase(getTotalMasterDataAsync.pending, (state) => {
        state.totalMasterLoading = true;
        state.totalMasterData = [];
        state.errors = "";
      })
      .addCase(getTotalMasterDataAsync.fulfilled, (state, action) => {
        state.totalMasterLoading = false;
        state.totalMasterData = action.payload;
      })
      .addCase(getTotalMasterDataAsync.rejected, (state, action) => {
        state.totalMasterLoading = false;
        state.totalMasterData = [];
        state.errors = action.payload as string;
      })
      .addCase(getBoilerDataAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = "";
      })
      .addCase(getBoilerDataAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.boilerData = action.payload;
      })
      .addCase(getBoilerDataAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
      })
      .addCase(getPaymentDataAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = "";
      })
      .addCase(getPaymentDataAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.tableData = action.payload;
      })
      .addCase(getPaymentDataAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.tableData = [];
        state.errors = action.payload as string;
      })
      .addCase(postPaymentDataAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = "";
        state.tableStatus = false;
      })
      .addCase(postPaymentDataAsync.fulfilled, (state) => {
        state.isLoading = false;
        state.tableStatus = true;
      })
      .addCase(postPaymentDataAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.tableStatus = false;
        state.errors = action.payload as string;
      })
      .addCase(postViewPaymentAsync.pending, (state) => {
        state.tableDataViewLoading = true;
        state.tableDataView = [];
        state.errors = "";
      })
      .addCase(postViewPaymentAsync.fulfilled, (state, action) => {
        state.tableDataViewLoading = false;
        state.tableDataView = action.payload;
      })
      .addCase(postViewPaymentAsync.rejected, (state, action) => {
        state.tableDataViewLoading = false;
        state.tableDataView = [];
        state.errors = action.payload as string;
      });
  }
});

export const dashboardReducer = dashboardSlice.reducer;
