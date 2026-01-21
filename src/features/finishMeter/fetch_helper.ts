import { get, post, del } from "../../api/api_helper"
import * as url from "../../api/api-constants"

export const finishMtrApi = async (payload:number): Promise<any> => {
    return await get(`${url.GREIGE_INWARD_LOT_NUMBER_FINISH_METER}/${payload}`)
}
export const postFinishMtrApi = async (payload:number): Promise<any> => {
    return await post(url.GREIGE_INWARD_FINISH_METER,payload)
}
export const postBillGenerateApi = async (payload:number): Promise<any> => {
    return await post(url.GREIGE_INWARD_BILL_GENERATE,payload)
}
export const deleteFinishMtrApi = async (payload:number): Promise<any> => {
    return await del(`${url.GREIGE_INWARD_FINISH_METER}/${payload}`)
}