import { createSlice } from "@reduxjs/toolkit";
import { createUserAsync, getEmployeeIdAsync, permissionNameActionAsync, permissionNameByIdActionAsync } from "./userAction";

interface UserState {
  isLoading: boolean,
  employeeVerify: boolean,
  createLoading: boolean,
  createData: boolean,
  permisionName:any[],
  permisionNameById:any[],
  errors: string | null,
};

const userInitialState: UserState = {
  isLoading: false,
  employeeVerify: false,
  createLoading: false,
  createData: false,
  permisionName:[],
  permisionNameById:[],
  errors: "",
};

export const userSlice = createSlice({
  name: "user",
  initialState: userInitialState,
  reducers: {
    getEmployeeVerifyFalse: (state) => {
      state.employeeVerify = false;
    },
    getpermisionNameNull: (state) => {
      state.permisionName = [];
      state.permisionNameById = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getEmployeeIdAsync.pending, (state) => {
        state.isLoading = true;
        state.errors = "";
        state.employeeVerify = false;
      })
      .addCase(getEmployeeIdAsync.fulfilled, (state) => {
        state.isLoading = false;
        state.employeeVerify = true;
      })
      .addCase(getEmployeeIdAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.errors = action.payload as string;
        state.employeeVerify = false;
      })
      .addCase(createUserAsync.pending, (state) => {
        state.createLoading = true;
        state.createData = false;
        state.errors = "";
      })
      .addCase(createUserAsync.fulfilled, (state) => {
        state.createLoading = false;
        state.createData = true;
      })
      .addCase(createUserAsync.rejected, (state, action) => {
        state.createLoading = false;
        state.createData = false;
        state.errors = action.payload as string;
       })
       .addCase(permissionNameActionAsync.pending, (state) => {
        state.permisionName = [];
      })
      .addCase(permissionNameActionAsync.fulfilled, (state, action) => {
        state.permisionName = action.payload as any;
      })
      .addCase(permissionNameActionAsync.rejected, (state, action) => {
        state.permisionName = [];
        state.errors = action.payload as string;
      })
      .addCase(permissionNameByIdActionAsync.pending, (state) => {
        state.permisionNameById = [];
      })
      .addCase(permissionNameByIdActionAsync.fulfilled, (state, action) => {
        state.permisionNameById = action.payload;
      })
      .addCase(permissionNameByIdActionAsync.rejected, (state, action) => {
        state.permisionNameById = [];
        state.errors = action.payload as string;
      });
  },
});

export const {
  getEmployeeVerifyFalse,
  getpermisionNameNull
} = userSlice.actions;

export const userReducer = userSlice.reducer;


