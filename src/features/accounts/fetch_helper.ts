import { get, post } from "../../api/api_helper";
import * as url from "../../api/api-constants";


export const getBankDataApi = async (): Promise<any> => {
  return await get(`${url.ADD_BANK}`);
};

export const postBankDataApi = async (payload: number): Promise<any> => {
  return await post(url.ADD_BANK, payload);
};

export const getBankEntryViewApi = async (payload: any): Promise<any> => {
  const queryString = new URLSearchParams(payload).toString();
  return await get(`${url.BANK_ENTRIES}?${queryString}`);
};

export const postBankEntryViewApi = async (payload: number): Promise<any> => {
  return await post(url.BANK_ENTRIES, payload);
};

export const getDepartmentDataApi = async (): Promise<any> => {
  return await get(`${url.DEPARTMENT}/all`);
}

export const postDepartmentDataApi = async (payload: number): Promise<any> => {
  return await post(`${url.DEPARTMENT}/add`, payload);
};

export const getExpenseDataApi = async (payload: any): Promise<any> => {
  const queryString = new URLSearchParams(payload).toString();
  return await get(`${url.EXPENSE}?${queryString}`);
}

export const postExpenseDataApi = async (payload: number): Promise<any> => {
  return await post(url.EXPENSE, payload);
};