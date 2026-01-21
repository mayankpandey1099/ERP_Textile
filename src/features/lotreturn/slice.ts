import { createSlice } from "@reduxjs/toolkit";
import { fetchLotReturnViewAsync, getLotReturnAsync, postLotReturnAsync, postLotReturnDataAsync } from "./LotReturnAction";

interface LotReturnState {
  isLoading: boolean;
  data: any[];
  postData: any;
  errors: string | null;
  viewLoading: boolean;
  dataView: any[];
  lotLoading: boolean;
  lotData: null
};

const lotReturnInitialState: LotReturnState = {
  isLoading: false,
  data: [],
  postData: {},
  errors: "",
  viewLoading: false,
  dataView: [],
  lotLoading:false,
  lotData:null
};

export const lotReturnSlice = createSlice({
  name: "lotReturn",
  initialState: lotReturnInitialState,
  reducers: {
    resetLotReturnAction: (state) => {
      state.data = [];
      state.postData = {};
    },
    getLotReturnActionEmpty: (state) => {
      state.data = [];
    },
    resetPostLotReturn: (state) => {
      state.postData = {};
    },
  },
  extraReducers: (builder)=>{
    builder
    .addCase(getLotReturnAsync.pending, (state) => {
      state.isLoading = true;
      state.errors = null;
      state.data = [];
    })
    .addCase(getLotReturnAsync.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
    })
    .addCase(getLotReturnAsync.rejected, (state, action) => {
      state.isLoading = false;
      state.errors = action.payload as string;
      state.data = [];
    })
    .addCase(postLotReturnAsync.pending, (state) => {
      state.errors = null;
      state.isLoading = true;
      state.postData = {};
    })
    .addCase(postLotReturnAsync.fulfilled, (state, action) => {
      state.isLoading = false;
      state.postData = action.payload;
      state.data = [];
    })
    .addCase(postLotReturnAsync.rejected, (state, action) => {
      state.isLoading = false;
      state.postData = {};
      state.errors = action.payload as string;
    })
    .addCase(fetchLotReturnViewAsync.pending, (state) => {
      state.viewLoading = true;
      state.dataView = [];
      state.errors = null;
    })
    .addCase(fetchLotReturnViewAsync.fulfilled, (state, action) => {
      state.viewLoading = false;
      state.dataView = action.payload;
    })
    .addCase(fetchLotReturnViewAsync.rejected, (state, action) => {
      state.viewLoading = false;
      state.dataView = [];
      state.errors = action.payload as string;
    })
    .addCase(postLotReturnDataAsync.pending, (state) => {
      state.lotLoading = true;
      state.postData = {};
      state.errors = null;
    })
    .addCase(postLotReturnDataAsync.fulfilled, (state, action) => {
      state.lotLoading = false;
      state.postData = action.payload;
    })
    .addCase(postLotReturnDataAsync.rejected, (state, action) => {
      state.lotLoading = false;
      state.postData = {};
      state.errors = action.payload as string;
    });
  }
});

export const {
  resetLotReturnAction,
  resetPostLotReturn
} = lotReturnSlice.actions;

export const lotReturnReducer = lotReturnSlice.reducer;
