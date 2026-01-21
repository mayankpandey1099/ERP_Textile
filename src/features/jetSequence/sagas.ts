import type { CallEffect, PutEffect } from 'redux-saga/effects';
import { call, all, takeEvery, put } from 'redux-saga/effects';
import { toast } from 'react-toastify';
import { fetchJetsSuccess, fetchLabNoFailure, fetchLabNoSuccess, updateJetsFailure, updateJetsSuccess,fetchDeleteRequestFailure, fetchDeleteRequestSuccess, 
  requestLotNoSuccess, requestLotNoFailure ,
  submitPlnReqFunctionSuccess, submitPlnReqFunctionFailure, 
  fetchShadeNoFailure,
  fetchShadeNoSuccess,
} from './slice';
import { changeJetPrefernceApi, deleteRequestApi, jetSequenceListApi, labNoListApi, requestLotNoApi, shadeNoListApi, submitPlnReqAPI } from './fetch_helper';

function* jetSequenceFunction(): Generator<
  | CallEffect<any>
  | PutEffect<{
      payload: any;
      type: 'jets/fetchJetsSuccess';
    }>,
  void,
  unknown
> {
  try {
    const response = yield call(jetSequenceListApi);
    const success: boolean = (response as { data: any }).data.success as boolean;
    if (
      typeof response === 'object' &&
      response !== null &&
      'data' in response && success
    ) {
      yield put(
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        fetchJetsSuccess((response as { data: any }).data.data), 

      );
    } else {
      console.error('Unexpected response structure:', response);
      
    }
  } catch (e) {
    console.error('Unexpected response structure:', e);
    
  }
}

// function* labNoFunction(): Generator<
//   | CallEffect<any>
//   | PutEffect<{
//       payload: any;
//       type: 'jets/fetchLabNoSuccess';
//     }>,
//   void,
//   unknown
// > {
//   try {
//     const response = yield call(labNoListApi);
//     const success: boolean = (response as { data: any }).data.success as boolean;
//     if (
//       typeof response === 'object' &&
//       response !== null &&
//       'data' in response && success
//     ) {
//       yield put(
//         // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
//         fetchLabNoSuccess((response as { data: any }).data.data), 

//       );
//     } else {
//       console.error('Unexpected response structure:', response);
      
//     }
//   } catch (e) {
//     console.error('Unexpected response structure:', e);
    
//   }
// }

function* postLabNoFunction(_actions: any): Generator<
  | CallEffect<any>
  | PutEffect<{
      payload: any;
      type: 'jets/fetchLabNoSuccess';
    }>
  | PutEffect<{
      payload: any;
      type: 'jets/fetchLabNoFailure';
    }>,
  void,
  unknown
> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const response = yield call(labNoListApi);
    const success: boolean = (response as { data: any }).data.success as boolean;
    const message: string = (response as { data: any }).data.message as string;
    if (
      typeof response === 'object' &&
      response !== null &&
      'data' in response && success
    ) {
      yield put(
        fetchLabNoSuccess((response as { data: any }).data.data),
      );
      toast.success("Party edit Successfully", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    } else {
      console.error('Unexpected response structure:', response);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      yield put(fetchLabNoFailure((response as { data: any }).data.message),)
      toast.error(message, {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  } catch (e) {
    if (e instanceof Error) {
      yield put(
        fetchLabNoFailure("someting went wrong!"),
      );
      toast.error("Please try again!", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  }
}

function* postShadeNoFunction(_actions: any): Generator<
  | CallEffect<any>
  | PutEffect<{
      payload: any;
      type: 'jets/fetchShadeNoSuccess';
    }>
  | PutEffect<{
      payload: any;
      type: 'jets/fetchShadeNoFailure';
    }>,
  void,
  unknown
> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const response = yield call(shadeNoListApi);
    const success: boolean = (response as { data: any }).data.success as boolean;
    const message: string = (response as { data: any }).data.message as string;
    if (
      typeof response === 'object' &&
      response !== null &&
      'data' in response && success
    ) {
      yield put(
        fetchShadeNoSuccess((response as { data: any }).data.data),
      );
      toast.success("Party edit Successfully", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    } else {
      console.error('Unexpected response structure:', response);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      yield put(fetchShadeNoFailure((response as { data: any }).data.message),)
      toast.error(message, {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  } catch (e) {
    if (e instanceof Error) {
      yield put(
        fetchShadeNoFailure("someting went wrong!"),
      );
      toast.error("Please try again!", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  }
}

function* changeJetSequenceFunction(actions: any): Generator<
  | CallEffect<any>
  | PutEffect<{
      payload: any;
      type: 'jets/updateJetsSuccess';
    }>
  | PutEffect<{
      payload: any;
      type: 'jets/updateJetsFailure';
    }>,
  void,
  unknown
> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const response = yield call(changeJetPrefernceApi, actions.payload);
    const success: boolean = (response as { data: any }).data.success as boolean;
    const message: string = (response as { data: any }).data.message as string;
    if (
      typeof response === 'object' &&
      response !== null &&
      'data' in response && success
    ) {
      yield put(
        updateJetsSuccess((response as { data: any }).data.data),
      );
      toast.success("Party edit Successfully", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    } else {
      console.error('Unexpected response structure:', response);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      yield put(updateJetsFailure((response as { data: any }).data.message),)
      toast.error(message, {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  } catch (e) {
    if (e instanceof Error) {
      yield put(
        updateJetsFailure("someting went wrong!"),
      );
      toast.error("Please try again!", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  }
}

function* deleteRequestFunction(actions: any): Generator<
  | CallEffect<any>
  | PutEffect<{
      payload: any;
      type: 'jets/fetchDeleteRequestSuccess';
    }>
  | PutEffect<{
      payload: any;
      type: 'jets/fetchDeleteRequestFailure';
    }>,
  void,
  unknown
> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const response = yield call(deleteRequestApi, actions.payload);
    const success: boolean = (response as { data: any }).data.success as boolean;
    const message: string = (response as { data: any }).data.message as string;
    if (
      typeof response === 'object' &&
      response !== null &&
      'data' in response && success
    ) {
      yield put(
        fetchDeleteRequestSuccess((response as { data: any }).data.data),
      );
      toast.success("Party edit Successfully", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    } else {
      console.error('Unexpected response structure:', response);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      yield put(fetchDeleteRequestFailure((response as { data: any }).data.message),)
      toast.error(message, {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  } catch (e) {
    if (e instanceof Error) {
      yield put(
        fetchDeleteRequestFailure("someting went wrong!"),
      );
      toast.error("Please try again!", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  }
}

function* requestLotNoApiAsync(actions: any): Generator<
  | CallEffect<any>
  | PutEffect<{
      payload: any;
      type: 'jets/requestLotNoSuccess';
    }>
  | PutEffect<{
      payload: any;
      type: 'jets/requestLotNoFailure';
    }>,
  void,
  unknown
> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const response = yield call(requestLotNoApi, actions.payload);
    const success: boolean = (response as { data: any }).data.success as boolean;
    const message: string = (response as { data: any }).data.message as string;
    if (
      typeof response === 'object' &&
      response !== null &&
      'data' in response && success
    ) {
      yield put(
        requestLotNoSuccess((response as { data: any }).data.data),
      );
      toast.success("Party edit Successfully", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    } else {
      console.error('Unexpected response structure:', response);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      yield put(requestLotNoFailure((response as { data: any }).data.message),)
      toast.error(message, {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  } catch (e) {
    if (e instanceof Error) {
      yield put(
        requestLotNoFailure("someting went wrong!"),
      );
      toast.error("Please try again!", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  }
}

function* submitPlnReqFunction(actions: any): Generator<
  | CallEffect<any>
  | PutEffect<{
      payload: any;
      type: 'jets/submitPlnReqFunctionSuccess';
    }>
  | PutEffect<{
      payload: any;
      type: 'jets/submitPlnReqFunctionFailure';
    }>,
  void,
  unknown
> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const response = yield call(submitPlnReqAPI, actions.payload);
    const success: boolean = (response as any ).success as boolean;
    const message: string = (response as any ).message as string;
    if (
      typeof response === 'object' &&
      response !== null &&
      'data' in response && success
    ) {
      yield put(
        submitPlnReqFunctionSuccess((response as { data: any }).data),
      );
      toast.success("Party edit Successfully", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    } else {
      console.error('Unexpected response structure:', response);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      yield put(submitPlnReqFunctionFailure((response as { data: any }).data.message),)
      toast.error(message, {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  } catch (e) {
    if (e instanceof Error) {
      yield put(
        submitPlnReqFunctionFailure("someting went wrong!"),
      );
      toast.error("Please try again!", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  }
}

function* jetSequencePostSaga(): Generator<ReturnType<typeof all>, void, unknown> {
  yield all([takeEvery('jets/fetchJetsStart', jetSequenceFunction)]);
  yield all([takeEvery('jets/updateJetsStart', changeJetSequenceFunction)]);
  yield all([takeEvery('jets/fetchLabNoStart', postLabNoFunction)]);
  yield all([takeEvery('jets/fetchShadeNoStart', postShadeNoFunction)]);
  yield all([takeEvery('jets/fetchDeleteRequestStart', deleteRequestFunction)]);
  yield all([takeEvery('jets/requestLotNoStart', requestLotNoApiAsync)]);
  yield all([takeEvery('jets/submitPlnReqFunctionStart', submitPlnReqFunction)]);
}

export default jetSequencePostSaga;
