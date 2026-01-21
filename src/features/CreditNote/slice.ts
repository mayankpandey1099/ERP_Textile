import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ApiStatus } from "../jetSequence/slice";
import { creditNoteApprovelApi, debitNoteApprovelApi, deleteCreditNoteApi, fetchCreditNoteApi, fetchCreditNoteDataForApprovelApi, fetchDebitNoteDataForApprovelApi, fetchDebitViewListApi, fetchViewListApi, printCreditNoteApi } from "./fetch_helper";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";

const initialState = {
    creditNote: null,
    creditNoteStatus: ApiStatus.ideal,
    creditNoteMessage: "",
    creditNoteList: null,
    creditNoteListStatus: ApiStatus.ideal,
    creditNoteListMessage: "",
    debitNoteList: null,
    debitNoteListStatus: ApiStatus.ideal,
    debitNoteListMessage: "",
    viewList: null,
    viewListStatus: ApiStatus.ideal,
    viewListMessage: "",
    viewDebitList: null,
    viewDebitListStatus: ApiStatus.ideal,
    viewDebitListMessage: "",
    print: null,
    printStatus: ApiStatus.ideal,
    printMessage: "",
    printDebit: null,
    printDebitStatus: ApiStatus.ideal,
    printDebitMessage: "",
    postCreditNoteStatus: ApiStatus.ideal,
    postDebitNoteStatus: ApiStatus.ideal,
    deleteCreditNote: ApiStatus.ideal,
};


export const createCreditNote = createAsyncThunk(
    "creditNote/createCreditNote",
    async (payload: any, { rejectWithValue }) => {
      let response;
      try {
        response = await fetchCreditNoteApi(payload);

        if (response.data.success === false) {
          throw new Error(`${response.data.message}`);
        }
        showSuccessMessage(response.data.message as string);
        return response.data;
      } catch (error) {
        showErrorMessage(response.data.message as string);
        return rejectWithValue(response.data.message);
      }
    }
  );

  export const fetchCreateCreditNoteList = createAsyncThunk(
    "creditNote/fetchCreateCreditNoteList",
    async (payload: any, { rejectWithValue }) => {
      let response;
      try {
        response = await fetchCreditNoteDataForApprovelApi(payload);

        if (response.data.success === false) {
          throw new Error(`${response.data.message}`);
        }
        return response.data;
      } catch (error) {
        showErrorMessage(response.data.message as string);
        return rejectWithValue(response.data.message);
      }
    }
  );
  
  export const fetchCreateDebitNoteList = createAsyncThunk(
    "creditNote/fetchCreateDebitNoteList",
    async (payload: any, { rejectWithValue }) => {
      let response;
      try {
        response = await fetchDebitNoteDataForApprovelApi(payload);

        if (response.data.success === false) {
          throw new Error(`${response.data.message}`);
        }
        return response.data;
      } catch (error) {
        showErrorMessage(response.data.message as string);
        return rejectWithValue(response.data.message);
      }
    }
  );
  
  export const fetchViewList = createAsyncThunk(
    "creditNote/fetchViewList",
    async (payload: any, { rejectWithValue }) => {
      let response;
      try {
        response = await fetchViewListApi(payload);

        if (response.data.success === false) {
          throw new Error(`${response.data.message}`);
        }
        return response.data;
      } catch (error) {
        showErrorMessage(response.data.message as string);
        return rejectWithValue(response.data.message);
      }
    }
  );
  
  export const fetchDebitViewList = createAsyncThunk(
    "creditNote/fetchDebitViewList",
    async (payload: any, { rejectWithValue }) => {
      let response;
      try {
        response = await fetchDebitViewListApi(payload);

        if (response.data.success === false) {
          throw new Error(`${response.data.message}`);
        }
        return response.data;
      } catch (error) {
        showErrorMessage(response.data.message as string);
        return rejectWithValue(response.data.message);
      }
    }
  );
  
  export const printCreditNote = createAsyncThunk(
    "creditNote/printCreditNote",
    async (payload: string, { rejectWithValue }) => {
      let response;
      try {
        response = await printCreditNoteApi(payload);

        if (response.data.success === false) {
          throw new Error(`${response.data.message}`);
        }
        showSuccessMessage(response.data.message as string);
        return response.data;
      } catch (error) {
        showErrorMessage(response.data.message as string);
        return rejectWithValue(response.data.message);
      }
    }
  );
  
  export const printDebitNote = createAsyncThunk(
    "creditNote/printDebitNote",
    async (payload: string, { rejectWithValue }) => {
      let response;
      try {
        response = await printCreditNoteApi(payload);

        if (response.data.success === false) {
          throw new Error(`${response.data.message}`);
        }
        showSuccessMessage(response.data.message as string);
        return response.data;
      } catch (error) {
        showErrorMessage(response.data.message as string);
        return rejectWithValue(response.data.message);
      }
    }
  );
  
  export const postCreateCreditNote = createAsyncThunk(
    "creditNote/postCreateCreditNote",
    async (payload: any, { rejectWithValue }) => {
      let response;
      try {
        response = await creditNoteApprovelApi(+payload);

        if (response.data.success === false) {
          throw new Error(`${response.data.message}`);
        }
        showSuccessMessage(response.data.message as string);
        return response.data;
      } catch (error) {
        showErrorMessage(response.data.message as string);
        return rejectWithValue(response.data.message);
      }
    }
  );

  export const postCreateDebitNote = createAsyncThunk(
    "creditNote/postCreateDebitNote",
    async (payload: any, { rejectWithValue }) => {
      let response;
      try {
        response = await debitNoteApprovelApi(+payload);

        if (response.data.success === false) {
          throw new Error(`${response.data.message}`);
        }
        showSuccessMessage(response.data.message as string);
        return response.data;
      } catch (error) {
        showErrorMessage(response.data.message as string);
        return rejectWithValue(response.data.message);
      }
    }
  );

  export const asyncDeleteCreditNote = createAsyncThunk(
    "creditNote/asyncDeleteCreditNote",
    async (payload: any, { rejectWithValue }) => {
      let response;
      try {
        response = await deleteCreditNoteApi(+payload);

        if (response.data.success === false) {
          throw new Error(`${response.data.message}`);
        }
        showSuccessMessage(response.data.message as string);
        return response.data;
      } catch (error) {
        showErrorMessage(response.data.message as string);
        return rejectWithValue(response.data.message);
      }
    }
  );

export const CreditNoteSlice = createSlice({
    name: "creditNote",
    initialState,
    reducers: {
        clearcreditNote: (state) => {
            state.creditNoteStatus = ApiStatus.ideal;
        },
        clearPostCreditNoteStatus: (state) => {
          state.postCreditNoteStatus = ApiStatus.ideal;
        },
        clearPostDebitNoteStatus: (state) => {
          state.postDebitNoteStatus = ApiStatus.ideal;
        },
        clearPrintStatus: (state) => {
          state.printStatus = ApiStatus.ideal;
          state.printMessage = "";
          state.print = null;
        },
        clearPrintDebitStatus: (state) => {
          state.printDebitStatus = ApiStatus.ideal;
          state.printDebitMessage = "";
          state.printDebit = null;
        }, 
        clearDeleteStatus: (state) => {
          state.deleteCreditNote = ApiStatus.ideal;
        }
    },
    extraReducers: (builder) => {
        builder
          .addCase(createCreditNote.pending, (state) => {
            state.creditNoteStatus = ApiStatus.loading;
          })
          .addCase(createCreditNote.fulfilled, (state, action) => {
            state.creditNote = action.payload.data;
            state.creditNoteStatus = ApiStatus.success;
          })
          .addCase(createCreditNote.rejected, (state, action) => {
            state.creditNoteMessage = action.payload as string;
            state.creditNoteStatus = ApiStatus.error;
          });
        builder
          .addCase(fetchCreateCreditNoteList.pending, (state) => {
            state.creditNoteListStatus = ApiStatus.loading;
          })
          .addCase(fetchCreateCreditNoteList.fulfilled, (state, action) => {
            state.creditNoteList = action.payload.data;
            state.creditNoteListStatus = ApiStatus.success;
          })
          .addCase(fetchCreateCreditNoteList.rejected, (state, action) => {
            state.creditNoteListMessage = action.payload as string;
            state.creditNoteListStatus = ApiStatus.error;
          });
        builder
          .addCase(fetchCreateDebitNoteList.pending, (state) => {
            state.debitNoteListStatus = ApiStatus.loading;
          })
          .addCase(fetchCreateDebitNoteList.fulfilled, (state, action) => {
            state.debitNoteList = action.payload.data;
            state.debitNoteListStatus = ApiStatus.success;
          })
          .addCase(fetchCreateDebitNoteList.rejected, (state, action) => {
            state.debitNoteListMessage = action.payload as string;
            state.debitNoteListStatus = ApiStatus.error;
          });
        builder
          .addCase(fetchViewList.pending, (state) => {
            state.viewListStatus = ApiStatus.loading;
          })
          .addCase(fetchViewList.fulfilled, (state, action) => {
            state.viewList = action.payload.data;
            state.viewListStatus = ApiStatus.success;
          })
          .addCase(fetchViewList.rejected, (state, action) => {
            state.viewListMessage = action.payload as string;
            state.viewListStatus = ApiStatus.error;
          });
          builder
          .addCase(fetchDebitViewList.pending, (state) => {
            state.viewDebitListStatus = ApiStatus.loading;
          })
          .addCase(fetchDebitViewList.fulfilled, (state, action) => {
            state.viewDebitList = action.payload.data;
            state.viewDebitListStatus = ApiStatus.success;
          })
          .addCase(fetchDebitViewList.rejected, (state, action) => {
            state.viewDebitListMessage = action.payload as string;
            state.viewDebitListStatus = ApiStatus.error;
          });
        builder
          .addCase(printCreditNote.pending, (state) => {
            state.printStatus = ApiStatus.loading;
          })
          .addCase(printCreditNote.fulfilled, (state, action) => {
            state.print = action.payload.data;
            state.printStatus = ApiStatus.success;
          })
          .addCase(printCreditNote.rejected, (state, action) => {
            state.printMessage = action.payload as string;
            state.printStatus = ApiStatus.error;
          });
        builder
          .addCase(printDebitNote.pending, (state) => {
            state.printDebitStatus = ApiStatus.loading;
          })
          .addCase(printDebitNote.fulfilled, (state, action) => {
            state.printDebit = action.payload.data;
            state.printDebitStatus = ApiStatus.success;
          })
          .addCase(printDebitNote.rejected, (state, action) => {
            state.printDebitMessage = action.payload as string;
            state.printDebitStatus = ApiStatus.error;
          });
        builder
          .addCase(postCreateCreditNote.pending, (state) => {
            state.postCreditNoteStatus = ApiStatus.loading;
          })
          .addCase(postCreateCreditNote.fulfilled, (state) => {
            state.postCreditNoteStatus = ApiStatus.success;
          })
          .addCase(postCreateCreditNote.rejected, (state) => {
            state.postCreditNoteStatus = ApiStatus.error;
          });
        builder
          .addCase(postCreateDebitNote.pending, (state) => {
            state.postDebitNoteStatus = ApiStatus.loading;
          })
          .addCase(postCreateDebitNote.fulfilled, (state) => {
            state.postDebitNoteStatus = ApiStatus.success;
          })
          .addCase(postCreateDebitNote.rejected, (state) => {
            state.postDebitNoteStatus = ApiStatus.error;
          });
        builder
          .addCase(asyncDeleteCreditNote.pending, (state) => {
            state.deleteCreditNote = ApiStatus.loading;
          })
          .addCase(asyncDeleteCreditNote.fulfilled, (state) => {
            state.deleteCreditNote = ApiStatus.success;
          })
          .addCase(asyncDeleteCreditNote.rejected, (state) => {
            state.deleteCreditNote = ApiStatus.error;
          });
      }
    });


export const { clearcreditNote, clearPostCreditNoteStatus,clearPostDebitNoteStatus, clearPrintStatus, clearPrintDebitStatus, clearDeleteStatus
} = CreditNoteSlice.actions;

export const creditNoteReducer = CreditNoteSlice.reducer;
