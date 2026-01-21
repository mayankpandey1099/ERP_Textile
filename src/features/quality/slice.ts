import { createSlice } from "@reduxjs/toolkit";
import { getPartyNameAsync, getQualityCategoryNameAsync, postQualityAsync, postQualityViewAsync, putQualityAsync } from "./QualityAction";

interface QualityState {
  isLoading: boolean;
  data: boolean;
  errors: string | null;
  partyNameData: any[]; 
  qualityCategoryData: any[]; 
  viewLoading: boolean;
  dataView: any[]; 
  editQualityData: any | null; 
  putLoading: boolean;
  putData: boolean;
  pageNo: number;
}


const qualityInitialState: QualityState = {
  isLoading: false,
  data: false,
  errors: null,
  partyNameData: [],
  qualityCategoryData: [],
  viewLoading:false,
  dataView:[],
  editQualityData: null,
  putLoading:false,
  putData:false,
  pageNo: 1,
};

export const qualitySlice = createSlice({
  name: "quality",
  initialState: qualityInitialState,
  reducers: {
    resetQualityByIdAction: (state) => {
      state.editQualityData = null;
    },
    setPageNo: (state, action) =>{
      state.pageNo = action.payload;
    }
  },
  extraReducers:(builder)=>{
    builder
      .addCase(postQualityAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = null;
        state.data = false;
      })
      .addCase(postQualityAsync.fulfilled, (state) => {
        state.isLoading = false;
        state.data = true;
      })
      .addCase(postQualityAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
        state.data = false;
      })
      .addCase(getPartyNameAsync.pending, (state) => {
        state.partyNameData = [];
        state.errors = null;
      })
      .addCase(getPartyNameAsync.fulfilled, (state, action) => {
        state.partyNameData = action.payload;
      })
      .addCase(getPartyNameAsync.rejected, (state, action) => {
        state.partyNameData = [];
        state.errors = action.payload as string;
      })
      .addCase(getQualityCategoryNameAsync.pending, (state) => {
        state.errors = null;
        state.qualityCategoryData = [];
      })
      .addCase(getQualityCategoryNameAsync.fulfilled, (state, action) => {
        state.qualityCategoryData = action.payload;
      })
      .addCase(getQualityCategoryNameAsync.rejected, (state, action) => {
        state.qualityCategoryData = [];
        state.errors = action.payload as string;
      })
      .addCase(postQualityViewAsync.pending, (state) => {
        state.viewLoading = true;
        state.dataView = [];
      })
      .addCase(postQualityViewAsync.fulfilled, (state, action) => {
        state.viewLoading = false;
        state.dataView =action.payload;
      })
      .addCase(postQualityViewAsync.rejected, (state, action) => {
        state.viewLoading = false;
        state.dataView = [];
        state.errors = action.payload as string;
      })
      .addCase(putQualityAsync.pending, (state) => {
        state.putLoading = true;
        state.putData = false;
      })
      .addCase(putQualityAsync.fulfilled, (state) => {
        state.putLoading = false;
        state.putData = true;
      })
      .addCase(putQualityAsync.rejected, (state, action) => {
        state.putLoading = false;
        state.putData = false;
        state.errors = action.payload as string;
      });
  }
});

export const { resetQualityByIdAction, setPageNo } = qualitySlice.actions;

export const qualityReducer = qualitySlice.reducer;
