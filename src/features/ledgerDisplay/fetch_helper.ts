import { get } from "../../api/api_helper";
import * as url from "../../api/api-constants";

export const fetchLedgerDisplayDataApi = async (payload: any): Promise<any> => {
    return await get(`${url.TRANSACTION}?${payload}`);
};
