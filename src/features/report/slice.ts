import { createSlice } from "@reduxjs/toolkit";
import { fetchGstRegistrationAsync, fetchLegureAsync, fetchLegureSummaryAsync, fetchPendingReportAsync, reportInwardAsync, reportSalesAsync } from "./ReportAction";


interface ReportState {
  isLoading: boolean;
  data: any | null;
  errors: string | null;
  qualityCodeNameValue: any[];
};

const reportInitialState: ReportState = {
  isLoading: false,
  data: null,
  errors: "",
  qualityCodeNameValue: [],
};

export const reportSlice = createSlice({
  name: "report",
  initialState: reportInitialState,
  reducers: {
    resetReportAction: (state) => {
      state.data = null;
    }
  },
  extraReducers: (builder)=>{
    builder
      .addCase(reportSalesAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = null;
      })
      .addCase(reportSalesAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(reportSalesAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
      })
      .addCase(reportInwardAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = null;
      })
      .addCase(
        reportInwardAsync.fulfilled, (state, action) => {
          state.isLoading = false;
          state.data = action.payload;
        },
      )
      .addCase(reportInwardAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
      })
      .addCase(fetchLegureSummaryAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = null;
      })
      .addCase(fetchLegureSummaryAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchLegureSummaryAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
      })
      .addCase(fetchLegureAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = null;
      })
      .addCase(fetchLegureAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchLegureAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
      })
      .addCase(fetchGstRegistrationAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = null;
      })
      .addCase(fetchGstRegistrationAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchGstRegistrationAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
      })
      .addCase(fetchPendingReportAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = null;
      })
      .addCase(fetchPendingReportAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchPendingReportAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
      })
  }
});

export const {
  resetReportAction
} = reportSlice.actions;

export const reportReducer = reportSlice.reducer;
