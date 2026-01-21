import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createledgerApi, fetchAddreesByLedgerIdApi, fetchAllPartiesLedgerNamesListApi, fetchLedgerCodeApi, fetchLedgerDescriptionWithNamesApi, fetchLedgerNamesListApi, fetchLedgerNamesListWithTypeApi } from "./fetch_helper";
import { ApiStatus } from "../jetSequence/slice";

export interface ListState {
    data: any;
    status: ApiStatus;
    msg: string;
}
export const initialListState: ListState = {
    data: [],
    status: ApiStatus.ideal,
    msg: "",
};

export const initialState = {
    ledger: null,
    ledgerStatus: ApiStatus.ideal,
    ledgerMessage: "",
    ledgerList: [],
    ledgerListStatus: ApiStatus.ideal,
    ledgerListMessage: "",
    ledgerDescList: [],
    ledgerDescListStatus: ApiStatus.ideal,
    ledgerDescListMessage: "",
    ledgerAddress: null,
    ledgerAddressStatus: ApiStatus.ideal,
    ledgerAddressMessage: "",
    ledgerNames: initialListState,

};

export const fetchLedgerNamesList = createAsyncThunk(
    "ledger/fetchLedgerNamesList",
    async (_, { rejectWithValue }) => {
        let response;
        try {
            response = await fetchLedgerNamesListApi();
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const fetchAllPartiesLedgerNamesList = createAsyncThunk(
    "ledger/fetchAllPartiesLedgerNamesList",
    async (_, { rejectWithValue }) => {
        let response;
        try {
            response = await fetchAllPartiesLedgerNamesListApi();
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const fetchLedgerNamesListWithType = createAsyncThunk(
    "ledger/fetchLedgerNamesListWithType",
    async (payload: any, { rejectWithValue }) => {
        let response;
        try {
            response = await fetchLedgerNamesListWithTypeApi(payload);
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const fetchAddressByledgerId = createAsyncThunk(
    "ledger/fetchAddressByledgerId",
    async (payload: any, { rejectWithValue }) => {
        let response;
        try {
            response = await fetchAddreesByLedgerIdApi(payload);
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const fetchLedgerDescriptionWithNames = createAsyncThunk(
    "ledger/fetchLedgerDescriptionWithNames",
    async (_, { rejectWithValue }) => {
        let response;
        try {
            response = await fetchLedgerDescriptionWithNamesApi();
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const createLedger = createAsyncThunk(
    "ledger/createLedger",
    async (payload: any, { rejectWithValue }) => {
        let response;
        try {
            response = await createledgerApi(payload);
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const fetchLedgerCodeExist = createAsyncThunk(
    "ledger/createLedger",
    async (payload: any, { rejectWithValue }) => {
        let response;
        try {
            response = await fetchLedgerCodeApi(payload);
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const ledgerSlice = createSlice({
    name: "ledger",
    initialState,
    reducers: {
        clearLedgerListStatus: (state) => {
            state.ledgerListStatus = ApiStatus.ideal;
            state.ledgerListMessage = "";
        },
        clearLedgerStatus: (state) => {
            state.ledgerStatus = ApiStatus.ideal;
            state.ledgerMessage = "";
        },
        updateLedgerAddress: (state, action) => {
            state.ledgerAddress = action.payload;
            state.ledgerAddressStatus = ApiStatus.success;
            state.ledgerAddressMessage = "success";
        },
        clearLedgerAddress: (state) => {
            state.ledgerAddress = null;
            state.ledgerAddressStatus = ApiStatus.ideal;
            state.ledgerAddressMessage = "";
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchLedgerNamesList.pending, (state) => {
                state.ledgerListStatus = ApiStatus.loading;
            })
            .addCase(fetchLedgerNamesList.fulfilled, (state, action) => {
                state.ledgerListStatus = ApiStatus.success;
                state.ledgerList = action.payload.data;
                state.ledgerListMessage = action.payload.message as string;
            })
            .addCase(fetchLedgerNamesList.rejected, (state, action) => {
                state.ledgerListStatus = ApiStatus.error;
                state.ledgerListMessage = action.payload as string;
            });
        builder
            .addCase(fetchAllPartiesLedgerNamesList.pending, (state) => {
                state.ledgerListStatus = ApiStatus.loading;
            })
            .addCase(
                fetchAllPartiesLedgerNamesList.fulfilled,
                (state, action) => {
                    state.ledgerListStatus = ApiStatus.success;
                    state.ledgerList = action.payload.data;
                    state.ledgerListMessage = action.payload.message as string;
                },
            )
            .addCase(
                fetchAllPartiesLedgerNamesList.rejected,
                (state, action) => {
                    state.ledgerListStatus = ApiStatus.error;
                    state.ledgerListMessage = action.payload as string;
                },
            );
        builder
            .addCase(createLedger.pending, (state) => {
                state.ledgerStatus = ApiStatus.loading;
            })
            .addCase(createLedger.fulfilled, (state, action) => {
                state.ledgerStatus = ApiStatus.success;
                state.ledger = action.payload.data;
                state.ledgerMessage = action.payload.message as string;
            })
            .addCase(createLedger.rejected, (state, action) => {
                state.ledgerStatus = ApiStatus.error;
                state.ledgerMessage = action.payload as string;
            });
        builder
            .addCase(fetchLedgerDescriptionWithNames.pending, (state) => {
                state.ledgerDescListStatus = ApiStatus.loading;
            })
            .addCase(
                fetchLedgerDescriptionWithNames.fulfilled,
                (state, action) => {
                    state.ledgerDescListStatus = ApiStatus.success;
                    state.ledgerDescList = action.payload.data;
                    state.ledgerDescListMessage = action.payload
                        .message as string;
                },
            )
            .addCase(
                fetchLedgerDescriptionWithNames.rejected,
                (state, action) => {
                    state.ledgerDescListStatus = ApiStatus.error;
                    state.ledgerDescListMessage = action.payload as string;
                },
            );
        builder
            .addCase(fetchAddressByledgerId.pending, (state) => {
                state.ledgerAddressStatus = ApiStatus.loading;
            })
            .addCase(fetchAddressByledgerId.fulfilled, (state, action) => {
                state.ledgerAddressStatus = ApiStatus.success;
                state.ledgerAddress = action.payload.data;
                state.ledgerAddressMessage = action.payload.message as string;
            })
            .addCase(fetchAddressByledgerId.rejected, (state, action) => {
                state.ledgerAddressStatus = ApiStatus.error;
                state.ledgerAddressMessage = action.payload as string;
            });
            builder
            .addCase(fetchLedgerNamesListWithType.pending, (state) => {
                state.ledgerNames.status = ApiStatus.loading;
            })
            .addCase(fetchLedgerNamesListWithType.fulfilled, (state, action) => {
                state.ledgerNames.msg = action.payload.message;
                state.ledgerNames.data = action.payload.data;
                state.ledgerNames.status = ApiStatus.success;
            })
            .addCase(fetchLedgerNamesListWithType.rejected, (state, action) => {
                state.ledgerNames.status = ApiStatus.error;
                state.ledgerNames.msg = action.payload as string;
            });
    },
});

export const { clearLedgerListStatus, clearLedgerStatus, updateLedgerAddress, clearLedgerAddress } =
    ledgerSlice.actions;

export const ledgerReducer = ledgerSlice.reducer;
