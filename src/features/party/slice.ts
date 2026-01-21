import { createSlice } from "@reduxjs/toolkit";
import { getAddressByPartyIdAsync, getMasterAsync, getPartyByIdAsync, postPartyAsync, postPartyViewAsync, putPartyAsync } from "./PartyAction";
import { ApiStatus } from "../jetSequence/slice";

interface party {
  isLoading: boolean,
  data: boolean,
  errors: null | string,
  masterData: any[],
  editPartyData: null,
  putLoading: boolean,
  putData: boolean,
  viewLoading: boolean,
  dataView: any[],
  partyDetails: any,
  pageNo: number,
  editLoading: ApiStatus
};

const partyInitialState: party = {
  isLoading: false,
  data: true,
  errors: "",
  masterData: [],
  editPartyData: null,
  putLoading:false,
  putData:false,
  viewLoading:false,
  dataView:[],
  partyDetails: null,
  pageNo: 1,
  editLoading: ApiStatus.ideal
};

export const partySlice = createSlice({
  name: "party",
  initialState: partyInitialState,
  reducers: {
    resetPartyByIdAction: (state) => {
      state.editPartyData = null;
      state.errors = null;
    },
    resetPartyDetails: (state) =>{
      state.partyDetails = null;
    },
    setPageNo: (state, action) =>{
      state.pageNo = action.payload;
    }
  },
  extraReducers: (builder)=>{
    builder
    .addCase(postPartyAsync.pending, (state) => {
      state.isLoading = true;
      state.errors = "";
      state.data = false;
    })
    .addCase(postPartyAsync.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload || true;
    })
    .addCase(postPartyAsync.rejected, (state, action) => {
      state.isLoading = false;
      state.data = false;
      state.errors = action.payload as string;
    })
    .addCase(getMasterAsync.pending, (state) => {
      state.masterData = [];
    })
    .addCase(getMasterAsync.fulfilled, (state, action) => {
      state.masterData = action.payload;
    })
    .addCase(getMasterAsync.rejected, (state, action) => {
      state.masterData = [];
      state.errors = action.payload as string;
    })
    .addCase(getPartyByIdAsync.pending, (state) => {
      state.editPartyData = null;
      state.errors = null;
      state.editLoading = ApiStatus.loading;
    })
    .addCase(getPartyByIdAsync.fulfilled, (state, action) => {
      state.editPartyData = action.payload;
      state.editLoading = ApiStatus.success;
    })
    .addCase(getPartyByIdAsync.rejected, (state, action) => {
      state.editPartyData = null;
      state.errors = action.payload as string;
      state.editLoading = ApiStatus.error;
    })
    .addCase(putPartyAsync.pending, (state) => {
      state.putLoading = true;
      state.putData = false;
    })
    .addCase(putPartyAsync.fulfilled, (state) => {
      state.putLoading = false;
      state.putData = true;
    })
    .addCase(putPartyAsync.rejected, (state, action) => {
      state.putLoading = false;
      state.putData = false;
      state.errors = action.payload as string;
    })
    .addCase(postPartyViewAsync.pending, (state) => {
      state.viewLoading = true;
      state.dataView = [];
      state.errors = null;
    })
    .addCase(postPartyViewAsync.fulfilled, (state, action) => {
      state.viewLoading = false;
      state.dataView = action.payload;
    })
    .addCase(postPartyViewAsync.rejected, (state, action) => {
      state.viewLoading = false;
      state.dataView = [];
      state.errors = action.payload as string;
    })
    .addCase(getAddressByPartyIdAsync.pending, (state) => {
      state.partyDetails = null;
    })
    .addCase(getAddressByPartyIdAsync.fulfilled, (state, action) => {
      state.partyDetails = action.payload;
    })
    .addCase(getAddressByPartyIdAsync.rejected, (state) => {
      state.partyDetails = null;
    })  
  }
});

export const { resetPartyByIdAction, resetPartyDetails, setPageNo } = partySlice.actions;

export const partyReducer = partySlice.reducer;
