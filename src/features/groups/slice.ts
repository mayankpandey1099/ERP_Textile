import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
    createGroupApi,
    fetchGroupNamesListApi,
    fetchGroupNamesListByTypeApi,
} from "./fetch_helper";
import { ApiStatus } from "../jetSequence/slice";

export const initialState = {
    group: null,
    groupStatus: ApiStatus.ideal,
    groupMessage: "",
    groupList: [],
    groupListStatus: ApiStatus.ideal,
    groupListMessage: "",
};

export const fetchGroupNamesList = createAsyncThunk(
    "auth/fetchGroupNamesList",
    async (_, { rejectWithValue }) => {
        let response;
        try {
            response = await fetchGroupNamesListApi();
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const fetchGroupNamesListByType = createAsyncThunk(
    "auth/fetchGroupNamesList",
    async (payload: any, { rejectWithValue }) => {
        let response;
        try {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            response = await fetchGroupNamesListByTypeApi(payload);
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const createGroup = createAsyncThunk(
    "auth/createGroup",
    async (payload: any, { rejectWithValue }) => {
        let response;
        try {
            response = await createGroupApi(payload);
            if (response.data.success === false) {
                throw new Error(`${response.data.message}`);
            }
            return response.data;
        } catch (error) {
            return rejectWithValue(response?.data?.message);
        }
    },
);

export const groupSlice = createSlice({
    name: "group",
    initialState,
    reducers: {
        clearGroupStatus: (state) => {
            state.groupStatus = ApiStatus.ideal;
            state.groupMessage = "";
        },
        clearGroupListStatus: (state) => {
            state.groupListStatus = ApiStatus.ideal;
            state.groupListMessage = "";
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchGroupNamesList.pending, (state) => {
                state.groupListStatus = ApiStatus.loading;
            })
            .addCase(fetchGroupNamesList.fulfilled, (state, action) => {
                state.groupListStatus = ApiStatus.success;
                state.groupList = action.payload.data;
                state.groupListMessage = action.payload.message as string;
            })
            .addCase(fetchGroupNamesList.rejected, (state, action) => {
                state.groupListStatus = ApiStatus.error;
                state.groupListMessage = action.payload as string;
            });
        builder
            .addCase(createGroup.pending, (state) => {
                state.groupStatus = ApiStatus.loading;
            })
            .addCase(createGroup.fulfilled, (state, action) => {
                state.groupStatus = ApiStatus.success;
                state.group = action.payload.data;
                state.groupMessage = action.payload.message as string;
            })
            .addCase(createGroup.rejected, (state, action) => {
                state.groupStatus = ApiStatus.error;
                state.groupMessage = action.payload as string;
            });
    },
});

export const { clearGroupListStatus, clearGroupStatus } = groupSlice.actions;

export const groupReducer = groupSlice.reducer;
