import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { createShadeApi } from './fetch_helper';
import { showErrorToast, showSuccessToast } from '../../utils/toastUtils';

export interface Task {
  id: number;
  preference: number;
  pid?: string | null;
  fabricFrom?: string;
  fabricTo: string;
  toMc: string;
  status: string | "status";
  lotNo?: string;
  takaList?: string;
  partyName?: string;
  partyCode?: string;
  qualityCode?: string;
  masterName?: string;
  mtr: number;
  wt: number;
  isPriority: boolean;
  shadeNo: string | undefined;
  labNo: string | undefined;
  hexCode: string;
  totalWeight: number;
}

type JetTasks = Record<string, Task[]>;

export enum ApiStatus {
  "loading",
  "ideal",
  "error",
  "success"
}

export interface JetState {
  jetSequence: JetTasks[];
  loading: boolean;
  error: string | null;
  updataJetSequence: any,
  fullScreen: boolean,
  shadeNos: any,
  shadeNoLaoding: boolean,
  shadeNoError: string,
  postShadeNo: any,
  postShadeNoLaoding: boolean,
  postShadeNoError: string,
  labNos: any,
  labNoLaoding: boolean,
  labNoError: string,
  deleteRequest: any | boolean,
  delRequestLoading: boolean,
  delRequestError: string,
  isRequestLoading: boolean,
  requestLotdata: any,
  postRequestLoading: boolean,
  postRequestData: any,
  plnRequestSuccess: boolean,
  shade: any;
  status: ApiStatus;
  msg: string;
}

const initialState: JetState = {
  jetSequence: [],
  loading: false,
  error: null,
  updataJetSequence: [],
  fullScreen: false,
  shadeNos: [],
  shadeNoLaoding: false,
  shadeNoError: "",
  postShadeNo: false,
  postShadeNoLaoding: false,
  postShadeNoError: "",
  labNos: [],
  labNoLaoding: false,
  labNoError: "",
  deleteRequest: null,
  delRequestLoading: false,
  delRequestError: "",
  isRequestLoading: false,
  requestLotdata: {},
  postRequestLoading: false,
  postRequestData: null,
  plnRequestSuccess: false,
  shade: null,
  status: ApiStatus.ideal,
  msg: "",
};

export const createShadeData = createAsyncThunk(
  "jets/createShadeData",
  async (payload: any, { rejectWithValue }) => {
    let response;
    try {
      response = await createShadeApi(payload);
      if (response.data.success === false) {
        throw new Error(`${response.data.message}`);
      }
      showSuccessToast(response.data.message as string);
      return response.data;
    } catch (error) {
      showErrorToast(response.data.message as string);
      return rejectWithValue(response.data.message);
    }
  }
);

const jetSlice = createSlice({
  name: 'jets',
  initialState,
  reducers: {
    fetchJetsStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchJetsSuccess(state, action: PayloadAction<JetTasks[]>) {
      state.jetSequence = action.payload;
      state.loading = false;
    },
    fetchShadeNoStart(state) {
      state.shadeNoLaoding = true;
      state.shadeNoError = "";
    },
    fetchShadeNoSuccess(state, action: PayloadAction<any>) {
      state.shadeNos = action.payload;
      state.shadeNoLaoding = false;
    },
    fetchShadeNoFailure(state, action: PayloadAction<string>) {
      state.shadeNoLaoding = false;
      state.shadeNoError = action.payload;
    },
    fetchLabNoStart(state) {
      state.labNoLaoding = true;
      state.labNoError = "";
    },
    fetchLabNoSuccess(state, action: PayloadAction<any>) {
      state.labNos = action.payload;
      state.labNoLaoding = false;
    },
    fetchLabNoFailure(state, action: PayloadAction<string>) {
      state.labNoLaoding = false;
      state.labNoError = action.payload;
    },
    fetchJetsFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
    updateJetsStart(state, action: PayloadAction<Task[]>) {
      state.loading = true;
      state.updataJetSequence = action.payload;
    },
    updateJetsSuccess(state, action: PayloadAction<any>) {
      state.updataJetSequence = action.payload;
      state.loading = false;
    },
    updateJetsFailure(state, action: PayloadAction<any>) {
      state.loading = false;
      state.error = action.payload as string;
    },
    fullScreen(state, action) {
      state.fullScreen = action.payload;
    },
    fetchDeleteRequestStart(state, _action: PayloadAction<any>) {
      state.delRequestLoading = true;
      state.delRequestError = "";
    },
    fetchDeleteRequestSuccess(state, action: PayloadAction<any>) {
      state.deleteRequest = action.payload;
      state.delRequestLoading = false;
    },
    fetchDeleteRequestFailure(state, action: PayloadAction<string>) {
      state.delRequestLoading = false;
      state.delRequestError = action.payload;
    },
    requestLotNoStart(state, _action: PayloadAction<any>) {
      state.isRequestLoading = true;
    },
    requestLotNoSuccess(state, action: PayloadAction<any>) {
      state.requestLotdata = action.payload;
      state.isRequestLoading = false;
    },
    requestLotNoFailure(state, _action: PayloadAction<string>) {
      state.isRequestLoading = false;
    },
    submitPlnReqFunctionStart(state, _action: PayloadAction<any>) {
      state.isRequestLoading = true;
    },
    submitPlnReqFunctionSuccess(state, action: PayloadAction<any>) {
      state.requestLotdata = action.payload;
      state.isRequestLoading = false;
      state.plnRequestSuccess = true;
    },
    submitPlnReqFunctionFailure(state, _action: PayloadAction<string>) {
      state.isRequestLoading = false;
    },
    clearJetSequence: (state) => {
      state.jetSequence = [];
    },
    clearLotData: (state) => {
      state.requestLotdata = {}
    },
    clearPlnRequestSuccesss: (state) => {
      state.plnRequestSuccess = false;
    },
    clearShadeStatus: (state) => {
      state.status = ApiStatus.ideal;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createShadeData.pending, (state) => {
        state.status = ApiStatus.loading;
      })
      .addCase(createShadeData.fulfilled, (state, action) => {
        state.shade = action.payload.data;
        state.msg = action.payload.message;
        state.status = ApiStatus.success;
      })
      .addCase(createShadeData.rejected, (state, action) => {
        state.msg = action.payload as string;
        state.status = ApiStatus.error;
      });
  }
});

export const { fetchJetsStart, fetchJetsSuccess, fetchJetsFailure, updateJetsStart,
  updateJetsSuccess, fullScreen, fetchLabNoSuccess, fetchLabNoStart, fetchLabNoFailure, fetchShadeNoSuccess, fetchShadeNoStart, fetchShadeNoFailure,
  updateJetsFailure, fetchDeleteRequestFailure, fetchDeleteRequestStart, fetchDeleteRequestSuccess,
  requestLotNoFailure, requestLotNoStart, requestLotNoSuccess, clearPlnRequestSuccesss,
  submitPlnReqFunctionFailure, submitPlnReqFunctionStart, submitPlnReqFunctionSuccess, clearJetSequence,
  clearLotData, clearShadeStatus } = jetSlice.actions;
export default jetSlice.reducer;
