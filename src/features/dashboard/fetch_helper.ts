import { get, post } from "../../api/api_helper"
import * as url from "../../api/api-constants"

export const getDataBoilerApi = async (payload: string): Promise<any> => {
    return await get(`${url.BOILER_ENERGY}/${payload}`)
}

export const getYearlyApi = async (payload: string): Promise<any> => {
    return await post(url.GET_YEARLY_DATA,payload)
}

export const getDailyApi = async (payload: string): Promise<any> => {
    return await post(url.GET_DAILY_DATA,payload)
}

export const getTotalMasterApi = async (payload: string): Promise<any> => {
    return await post(url.GET_TOTAL_MASTER_DATA,payload)
}

export const getPaymentApi = async (): Promise<any> => {
    return await get(url.GET_PAYMENT_DATA)
}

export const postPaymentApi = async (payload:any): Promise<any> => {
    return await post(url.POST_PAYMENT_DATA,payload)
}

export const postViewPaymentApi = async (payload:any): Promise<any> => {
    return await post(url.POST_VIEW_PAYMENT_DATA,payload)
}