import { createSlice } from "@reduxjs/toolkit";
import { editStockDataAsync, getLotNumberDataAsync, getQualityNameAsync, getStockDivideAsync, getStockPrintAsync, getStockVerifyAsync, getStockViewDataAsync, printJobCardByLotNo, putStockBatchData } from "./stockBatchAction";
import { ApiStatus } from "../jetSequence/slice";

const stockInitialState = {
  isLoading: false,
  dataPrintValue: false,
  dataPrint: [],
  qualityData: [],
  stockInTableData: {batchDataList:[]},
  autoValue:false,
  verifyData: false,
  errors: "",
  lotNo: null,
  activeNumber:null,
  viewLoading:false,
  dataView:[],
  lotPrintLoading:false,
  editStockData:null,
  putLoading:false,
  putData:false,
  editStockLoading: ApiStatus.ideal,
  editLoading: ApiStatus.ideal
};

export const stockSlice = createSlice({
  name: "stock",
  initialState: stockInitialState,
  reducers: {
    getStockDivideValueAction: (state) => {
      state.dataPrint = [];
    },
    getStockPrintValueAction: (state) => {
      state.dataPrint = [];
    },
    getStockVerifyFalseAction: (state) => {
      state.verifyData = false;
    },
    getStockInTableData: (state, actions) => {
      state.stockInTableData = actions.payload;
      state.activeNumber = null;
      state.lotNo = null;
    },
    setActiveLot: (state, action) => {
      state.activeNumber = action.payload;
    },
    autoValueTrue:(state) => {
      state.autoValue = true;
    },
    autoValueFalse:(state) => {
      state.autoValue = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getStockDivideAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = "";
      })
      .addCase(getStockDivideAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.dataPrint = action.payload;
      })
      .addCase(getStockDivideAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
      })
      .addCase(getStockPrintAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = "";
        state.dataPrintValue = false;
        state.dataPrint = [];
      })
      .addCase(getStockPrintAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.dataPrint = action.payload;
        state.dataPrintValue = true;
      })
      .addCase(getStockPrintAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.dataPrint = [];
        state.dataPrintValue = false;
        state.errors = action.payload as string;
      })
      .addCase(getStockVerifyAsync.pending, (state) => {
        state.verifyData = false;
      })
      .addCase(getStockVerifyAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.verifyData = action.payload;
      })
      .addCase(getStockVerifyAsync.rejected, (state, action) => {
        state.verifyData = false;
        state.errors = action.payload as string;
      })
      .addCase(getQualityNameAsync.pending, (state) => {
        state.qualityData = [];
        state.editLoading = ApiStatus.loading;
      })
      .addCase(getQualityNameAsync.fulfilled, (state, action) => {
        state.qualityData = action.payload;
        state.editLoading = ApiStatus.success;
      })
      .addCase(getQualityNameAsync.rejected, (state, action) => {
        state.qualityData = [];
        state.errors = action.payload as string;
        state.editLoading = ApiStatus.error;
      })
      .addCase(getLotNumberDataAsync.pending, (state) => {
        state.lotNo = null;
        state.errors = "";
      })
      .addCase(getLotNumberDataAsync.fulfilled, (state, action) => {
        state.lotNo = action.payload;
      })
      .addCase(getLotNumberDataAsync.rejected, (state, action) => {
        state.lotNo = null;
        state.errors = action.payload as string;
      })
      .addCase(getStockViewDataAsync.pending, (state) => {
        state.putData = false;
        state.viewLoading = true;
        state.dataView = [];
        state.editStockData = null;
        state.errors = "";
      })
      .addCase(getStockViewDataAsync.fulfilled,(state, action) => {
        state.viewLoading = false;
        state.dataView = action.payload;
        state.putData = false;
        state.editStockData = null;
      })
      .addCase(getStockViewDataAsync.rejected, (state, action) => {
        state.viewLoading = false;
        state.dataView = [];
        state.putData = false;
        state.errors = action.payload as string;
      })
      .addCase(putStockBatchData.pending, (state) => {
        state.putLoading = true;
        state.putData = false;
        state.errors = "";
      })
      .addCase(putStockBatchData.fulfilled, (state) => {
        state.putData = true;
        state.putLoading = false;
      })
      .addCase(putStockBatchData.rejected, (state, action) => {
        state.putLoading = false;
        state.putData = false;
        state.errors = action.payload as string;
      })
      .addCase(editStockDataAsync.pending, (state) => {
        state.editStockData = null;
        state.errors = "";
        state.editStockLoading = ApiStatus.loading;
      })
      .addCase(editStockDataAsync.fulfilled, (state, action) => {
        state.editStockData = action.payload;
        state.editStockLoading = ApiStatus.success;
      })
      .addCase(editStockDataAsync.rejected, (state, action) => {
        state.editStockData = null;
        state.errors = action.payload as string;
        state.editStockLoading = ApiStatus.error;
      })
      .addCase(printJobCardByLotNo.pending, (state) => {
        state.lotPrintLoading = true;
        state.dataPrint = [];
        state.errors = "";
      })
      .addCase(printJobCardByLotNo.fulfilled, (state, action) => {
        state.lotPrintLoading = false;
        state.dataPrint = action.payload;
      })
      .addCase(printJobCardByLotNo.rejected, (state, action) => {
        state.lotPrintLoading = false;
        state.dataPrint = [];
        state.errors = action.payload as string;
      })
  },
});

export const {
  getStockDivideValueAction,
  getStockPrintValueAction,
  getStockVerifyFalseAction,
  getStockInTableData,
  setActiveLot,
  autoValueTrue,
  autoValueFalse
} = stockSlice.actions;

export const stockReducer = stockSlice.reducer;


