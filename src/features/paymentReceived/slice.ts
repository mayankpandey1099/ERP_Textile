import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchAdvancePaymentByPartyIdApi, fetchPendingSalesBillListByLedgerIdApi, postInvoiceAdvancePaymentsApi, postInvoicePaymentsApi } from "./fetch_helper";
import { ApiStatus, initialAnyState } from "../../utils/types";

export const initialState = {
    paymentReceivedData: initialAnyState,
    pendingBills: initialAnyState,
    advancePaid: initialAnyState,
    advanceBill: initialAnyState,
    addBillPayment: initialAnyState,
};

export const fetchPendingSaleListByLedgerId = createAsyncThunk(
    "sales-payment/fetchPendingSaleListByLedgerId",
    async (payload: any, { rejectWithValue }) => {
        let response;
        try {
            response = await fetchPendingSalesBillListByLedgerIdApi(payload);
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const fetchAdvancePaymentByPartyIdAsync = createAsyncThunk(
    "sales-payment/fetchAdvancePaymentByPartyIdAsync",
    async (payload: any, { rejectWithValue }) => {
        let response;
        try {
            response = await fetchAdvancePaymentByPartyIdApi(payload);
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const postInvoicePayments = createAsyncThunk(
    "sales-payment/postInvoicePayments",
    async (payload: any, { rejectWithValue }) => {
        let response;
        try {
            response = await postInvoicePaymentsApi(payload);
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const postInvoiceAdvancePayments = createAsyncThunk(
    "sales-payment/postInvoiceAdvancePayments",
    async (payload: any, { rejectWithValue }) => {
        let response;
        try {
            response = await postInvoiceAdvancePaymentsApi(payload);
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const salesPaymentSlice = createSlice({
    name: "sales-payment",
    initialState,
    reducers: {
        clearPaymentReceivedDataStatus: (state) => {
            state.paymentReceivedData = initialAnyState;
        },
        clearPendingBillsListStatus: (state) => {
            state.pendingBills = initialAnyState;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchPendingSaleListByLedgerId.pending, (state) => {
                state.pendingBills.status = ApiStatus.loading;
            })
            .addCase(fetchPendingSaleListByLedgerId.fulfilled, (state, action) => {
                state.pendingBills.status = ApiStatus.success;
                state.pendingBills.data = action.payload.data;
                state.pendingBills.msg = action.payload.message as string;
            })
            .addCase(fetchPendingSaleListByLedgerId.rejected, (state, action) => {
                state.pendingBills.status = ApiStatus.error;
                state.pendingBills.msg = action.payload as string;
            });
        builder
            .addCase(fetchAdvancePaymentByPartyIdAsync.pending, (state) => {
                state.advancePaid.status = ApiStatus.loading;
            })
            .addCase(fetchAdvancePaymentByPartyIdAsync.fulfilled, (state, action) => {
                state.advancePaid.status = ApiStatus.success;
                state.advancePaid.data = action.payload.data;
                state.advancePaid.msg = action.payload.message as string;
            })
            .addCase(fetchAdvancePaymentByPartyIdAsync.rejected, (state, action) => {
                state.advancePaid.status = ApiStatus.error;
                state.advancePaid.msg = action.payload as string;
            });
        builder
            .addCase(postInvoicePayments.pending, (state) => {
                state.addBillPayment.status = ApiStatus.loading;
            })
            .addCase(postInvoicePayments.fulfilled, (state, action) => {
                state.addBillPayment.status = ApiStatus.success;
                state.addBillPayment.data = action.payload.data;
                state.addBillPayment.msg = action.payload.message as string;
            })
            .addCase(postInvoicePayments.rejected, (state, action) => {
                state.addBillPayment.status = ApiStatus.error;
                state.addBillPayment.msg = action.payload as string;
            });
        builder
            .addCase(postInvoiceAdvancePayments.pending, (state) => {
                state.advanceBill.status = ApiStatus.loading;
            })
            .addCase(postInvoiceAdvancePayments.fulfilled, (state, action) => {
                state.advanceBill.status = ApiStatus.success;
                state.advanceBill.data = action.payload.data;
                state.advanceBill.msg = action.payload.message as string;
            })
            .addCase(postInvoiceAdvancePayments.rejected, (state, action) => {
                state.advanceBill.status = ApiStatus.error;
                state.advanceBill.msg = action.payload as string;
            });
    },
});

export const { clearPaymentReceivedDataStatus, clearPendingBillsListStatus } = salesPaymentSlice.actions;

export const salesPaymentReducer = salesPaymentSlice.reducer;
