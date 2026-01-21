import { get, post, put,del } from "../../api/api_helper";
import * as url from "../../api/api-constants";

interface DispatchPayload {
    id: string;
    signByParty: string;
  }

  interface DispatchOtpPayload {
    invoiceNo: any;
    otp: any;
  }

export const getDispatchApi = async (payload: number): Promise<any> => {
  return await get(`${url.DISPATCH_GET_DATA}/${payload}`);
};

export const postDispatchApi = async (payload: number): Promise<any> => {
  return await post(url.DISPATCH_POST_DATA, payload);
};

export const fetchPreviewDataAPI = async (payload: any): Promise<any> => {
  return await post(`${url.DISPATCH_POST_DATA}/preview`, payload);
};

export const postDispatchInvoiceApi = async (payload: number): Promise<any> => {
  return await get(`${url.DISPATCH_INVOICE_DATA}/${payload}`);
};

export const postPaginationSignDispatchApi = async (
  payload: number
): Promise<any> => {
  return await post(url.DISPATCH_PAGINATION_SIGN_DATA, payload);
};

export const postPaginationViewDispatchApi = async (
  payload: number
): Promise<any> => {
  return await post(url.DISPATCH_PAGINATION_VIEW_DATA, payload);
};

export const putSignDispatchApi = async (payload: DispatchPayload): Promise<any> => {
  const data = { signByParty: payload.signByParty };
  return await put(`${url.DISPATCH_SIGN}/${payload.id}`, data);
};

export const getDeleteVerifyApi = async (payload: number): Promise<any> => {
  return await get(`${url.DISPATCH_GET_DATA_DELETE_VERIFY}/${payload}`);
};

export const postGenerateOTPApi = async (
  payload: number
): Promise<any> => {
  return await post(url.DISPATCH_GENERATE_OTP, payload);
};

export const postGenerateTrueOTPApi = async (payload: DispatchOtpPayload): Promise<any> => {
  return await del(`${url.DISPATCH_GENERATE_OTP_TRUE}/${payload.invoiceNo}/${payload.otp}`);
};
