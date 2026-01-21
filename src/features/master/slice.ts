import { createSlice } from "@reduxjs/toolkit";
import { createMasterAsync } from "./MasterAction";


interface MasterState {
  createLoading: boolean,
  masterData: boolean,
  errors: string | null
};
const masterInitialState: MasterState = {
  createLoading: false,
  masterData: false,
  errors: ""
};

export const masterSlice = createSlice({
  name: "master",
  initialState: masterInitialState,
  reducers: {
    createMasterAction: (state, _payload) => {
      state.createLoading = true;
      state.masterData = false;
    },
    createMasterSuccessAction: (state) => {
      state.createLoading = false;
      state.masterData = true;
    },
    createMasterErrorAction: (state) => {
      state.createLoading = false;
      state.masterData = false;
    }
  },
  extraReducers:(builder)=>{
    builder
      .addCase(createMasterAsync.pending, (state) => {
        state.createLoading = true;
        state.masterData = false;
        state.errors = null;
      })
      .addCase(createMasterAsync.fulfilled, (state, action) => {
        state.createLoading = false;
        state.masterData = action.payload;
      })
      .addCase(createMasterAsync.rejected, (state, action) => {
        state.createLoading = false;
        state.errors = action.payload as string;
        state.masterData = false;
      });
  }
});


export const masterReducer = masterSlice.reducer;
