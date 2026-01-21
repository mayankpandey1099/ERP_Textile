import { createSlice } from "@reduxjs/toolkit";
import { employeeFunctionViewAsync, getDepartmentData, getDesignationByIdAsync, getSubdepartmentByIdAsync, postEmployeeDataAsync, postUploadImageBack, postUploadImageEmployeeAsync, postUploadImageFront } from "./EmployeeAction";

interface EmployeeState {
    postEmployeeDataLoading: boolean,
    postEmployeeData: boolean,
    imageEmployee: any,
    imageAdhaarFront: any,
    imageAdhaarBack: any,
    imageEmployeeLoading: boolean,
    imageAdhaarFrontLoading: boolean,
    imageAdhaarBackLoading: boolean,
    departmentValue: any[],
    designationValue: any[],
    subdepartmentValue: any[],
    viewLoading: boolean,
    dataView: any[],
    errors: any
}

const employeeInitialState: EmployeeState = {
  postEmployeeDataLoading: false,
  postEmployeeData: false,
  imageEmployee: null,
  imageAdhaarFront: null,
  imageAdhaarBack: null,
  imageEmployeeLoading: false,
  imageAdhaarFrontLoading: false,
  imageAdhaarBackLoading: false,
  departmentValue: [],
  designationValue: [],
  subdepartmentValue: [],
  viewLoading: false,
  dataView: [],
  errors: null
}

export const employeeSlice = createSlice({
  name: "employee",
  initialState: employeeInitialState,
  reducers: {
    getUploadImageSuccess: (state) => {
      state.imageEmployee = null;
      state.imageAdhaarFront = null;
      state.imageAdhaarBack = null;
    },
  },
  extraReducers: (builder)=>{
    builder
      .addCase(postEmployeeDataAsync.pending, (state) => {
        state.postEmployeeDataLoading = true;
        state.postEmployeeData = false;
      })
      .addCase(postEmployeeDataAsync.fulfilled, (state) => {
        state.postEmployeeDataLoading = false;
        state.postEmployeeData = true;
      })
      .addCase(postEmployeeDataAsync.rejected, (state, action) => {
        state.postEmployeeDataLoading = false;
        state.postEmployeeData = false;
        state.errors = action.payload as string;
      })
      .addCase(postUploadImageEmployeeAsync.pending, (state) => {
        state.imageEmployeeLoading = true;
        state.imageEmployee = "";
      })
      .addCase(postUploadImageEmployeeAsync.fulfilled, (state, action) => {
        state.imageEmployee = action.payload;
        state.imageEmployeeLoading = false;
      })
      .addCase(postUploadImageEmployeeAsync.rejected, (state, action) => {
        state.imageEmployeeLoading = false;
        state.errors = action.payload;
      })
      .addCase(postUploadImageFront.pending, (state) => {
        state.imageAdhaarFrontLoading = true;
        state.imageAdhaarFront = "";
      })
      .addCase(postUploadImageFront.fulfilled, (state, action) => {
        state.imageAdhaarFront = action.payload;
        state.imageAdhaarFrontLoading = false;
      })
      .addCase(postUploadImageFront.rejected, (state, action) => {
        state.imageAdhaarFrontLoading = false;
        state.imageAdhaarFront = "";
        state.errors = action.payload;
      })
      .addCase(postUploadImageBack.pending, (state) => {
        state.imageAdhaarBackLoading = true;
        state.imageAdhaarBack = "";
      })
      .addCase(postUploadImageBack.fulfilled, (state, action) => {
        state.imageAdhaarBack = action.payload;
        state.imageAdhaarBackLoading = false;
      })
      .addCase(postUploadImageBack.rejected, (state, action) => {
        state.imageAdhaarBack = "";
        state.imageAdhaarBackLoading = false;
        state.errors = action.payload;
      })
      .addCase(getDepartmentData.pending, (state) => {
        state.departmentValue = [];
        state.errors = null;
      })
      .addCase(getDepartmentData.fulfilled, (state, action) => {
        state.departmentValue = action.payload;
      })
      .addCase(getDepartmentData.rejected, (state, action) => {
        state.departmentValue = [];
        state.errors = action.payload;
      })
      .addCase(getDesignationByIdAsync.pending, (state) => {
        state.designationValue = [];
      })
      .addCase(getDesignationByIdAsync.fulfilled, (state, action) => {
        state.designationValue = action.payload;
      })
      .addCase(getDesignationByIdAsync.rejected, (state, action) => {
        state.designationValue = [];
        state.errors = action.payload;
      })
      .addCase(getSubdepartmentByIdAsync.pending, (state) => {
        state.subdepartmentValue = [];
      })
      .addCase(getSubdepartmentByIdAsync.fulfilled, (state, action) => {
        state.subdepartmentValue = action.payload;
      })
      .addCase(getSubdepartmentByIdAsync.rejected, (state, action) => {
        state.subdepartmentValue = [];
        state.errors = action.payload;
      })
      .addCase(employeeFunctionViewAsync.pending, (state) => {
        state.viewLoading = true;
        state.dataView = [];
      })
      .addCase(employeeFunctionViewAsync.fulfilled, (state, action) => {
        state.viewLoading = false;
        state.dataView = action.payload;
      })
      .addCase(employeeFunctionViewAsync.rejected, (state, action) => {
        state.viewLoading = false;
        state.dataView = [];
        state.errors = action.payload as string;
      });
  }
});

export const {
  getUploadImageSuccess,
} = employeeSlice.actions;
export const employeeReducer = employeeSlice.reducer;
