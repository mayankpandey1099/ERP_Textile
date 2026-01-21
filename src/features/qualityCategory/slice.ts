import { createSlice } from '@reduxjs/toolkit';
import { postQualityCategoryAsync } from './QualityCategoryAction';


interface QualityCategory {
  isLoading: boolean;
  data: boolean;
  errors: null | string;
}
const qualityCategoryInitialState: QualityCategory = {
  isLoading: false,
  data:true,
  errors: null,
};

export const qualityCategorySlice = createSlice({
  name: 'qualityCategory',
  initialState: qualityCategoryInitialState,
  reducers: {
  },
  extraReducers: (builder)=>{
    builder
      .addCase(postQualityCategoryAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = null;
      })
      .addCase(postQualityCategoryAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(postQualityCategoryAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
      });
  }
});

export const qualityCategoryReducer = qualityCategorySlice.reducer;