import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchLedgerDisplayDataApi } from "./fetch_helper";
import { ApiStatus } from "../jetSequence/slice";
import { initialListState } from "../ledger/slice";

export const initialState = {
    trnasactionList: initialListState,
    
};

export const fetchLedgerDisplayData = createAsyncThunk(
    "ledgerDisplay/fetchLedgerDisplayData",
    async (payload: any, { rejectWithValue }) => {
        let response;
        try {
            response = await fetchLedgerDisplayDataApi(payload);
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const ledgerDisplaySlice = createSlice({
    name: "ledgerDisplay",
    initialState,
    reducers: {
        clearGeneralLedgerStatus: (state) => {
            state.trnasactionList.status = ApiStatus.ideal;
            state.trnasactionList.msg = "";
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchLedgerDisplayData.pending, (state) => {
                state.trnasactionList.status = ApiStatus.loading;
            })
            .addCase(fetchLedgerDisplayData.fulfilled, (state, action) => {
                state.trnasactionList.status = ApiStatus.success;
                state.trnasactionList.data = action.payload.data;
                state.trnasactionList.msg = action.payload.message as string;
            })
            .addCase(fetchLedgerDisplayData.rejected, (state, action) => {
                state.trnasactionList.status = ApiStatus.error;
                state.trnasactionList.msg = action.payload as string;
            });
    },
});

export const { clearGeneralLedgerStatus } = ledgerDisplaySlice.actions;

export const ledgerDisplayReducer = ledgerDisplaySlice.reducer;
