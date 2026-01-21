import { get, post } from "../../api/api_helper"
import * as url from "../../api/api-constants"

export const lotReturnApi = async (payload:number): Promise<any> => {
    return await get(`${url.LOT_RETURN_DATA}/${payload}`)
}

export const postLotReturnApi = async (payload:number): Promise<any> => {
    return await post(url.POST_LOT_RETURN_DATA,payload)
}

export const postPaginationLotReturnApi = async (
    payload: number
  ): Promise<any> => {
    return await post(url.LOT_RETURN_VIEW, payload);
  };

  export const postLotPrintApi = async (payload: number): Promise<any> => {
    return await get(`${url.LOT_RETURN_PRINT}/${payload}`);
  };