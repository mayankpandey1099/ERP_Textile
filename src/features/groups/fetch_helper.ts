import { get, post } from "../../api/api_helper";
import * as url from "../../api/api-constants";

export const fetchGroupNamesListApi = async (): Promise<any> => {
    return await get(url.GROUP);
};

export const fetchGroupNamesListByTypeApi = async (
    payload: string,
): Promise<any> => {
    return await get(`${url.GROUP}/child/${payload}`);
};

export const createGroupApi = async (payload: any): Promise<any> => {
    return await post(url.GROUP, payload);
};
