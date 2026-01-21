import { get, post } from "../../api/api_helper";
import * as url from "../../api/api-constants";

export const fetchLedgerNamesListApi = async (): Promise<any> => {
    return await get(url.LEDGER);
};

export const fetchLedgerDescriptionWithNamesApi = async (): Promise<any> => {
    return await get(`${url.LEDGER}/desc`);
};

export const fetchAllPartiesLedgerNamesListApi = async (): Promise<any> => {
    return await get(`${url.LEDGER}/parties`);
};

export const fetchLedgerNamesListWithTypeApi = async (payload: string | any): Promise<any> => {
    return await get(`${url.LEDGER}/parties/${payload}`);
};

export const fetchAddreesByLedgerIdApi = async (payload: any): Promise<any> => {
    return await get(`${url.LEDGER}/address/${payload}`);
};

export const createledgerApi = async (payload: any): Promise<any> => {
    return await post(url.LEDGER, payload);
};

export const fetchLedgerCodeApi = async (payload: any): Promise<any> => {
    return await get(`${url.LEDGER}/code/${payload}`);
};
