import { post } from "../../api/api_helper";
import * as url from "../../api/api-constants";

export const createGeneralLedgerApi = async (payload: any): Promise<any> => {
    return await post(url.GROUP, payload);
};
