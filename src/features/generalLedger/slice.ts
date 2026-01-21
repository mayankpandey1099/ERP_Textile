import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createGeneralLedgerApi } from "./fetch_helper";
import { ApiStatus } from "../jetSequence/slice";

export const initialState = {
    generalLedger: null,
    generalLedgerStatus: ApiStatus.ideal,
    generalLedgerMessage: "",
};

export const createGeneralLedger = createAsyncThunk(
    "generalLedger/createGeneral",
    async (payload: any, { rejectWithValue }) => {
        let response;
        try {
            response = await createGeneralLedgerApi(payload);
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const generalLedgerSlice = createSlice({
    name: "generalLedger",
    initialState,
    reducers: {
        clearGeneralLedgerStatus: (state) => {
            state.generalLedgerStatus = ApiStatus.ideal;
            state.generalLedgerMessage = "";
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(createGeneralLedger.pending, (state) => {
                state.generalLedgerStatus = ApiStatus.loading;
            })
            .addCase(createGeneralLedger.fulfilled, (state, action) => {
                state.generalLedgerStatus = ApiStatus.success;
                state.generalLedger = action.payload.data;
                state.generalLedgerMessage = action.payload.message as string;
            })
            .addCase(createGeneralLedger.rejected, (state, action) => {
                state.generalLedgerStatus = ApiStatus.error;
                state.generalLedgerMessage = action.payload as string;
            });
    },
});

export const { clearGeneralLedgerStatus } = generalLedgerSlice.actions;

export const generalLedgerReducer = generalLedgerSlice.reducer;
