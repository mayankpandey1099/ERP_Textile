import { get, post } from "../../api/api_helper"
import * as url from "../../api/api-constants"

export const getQualityNameCode = async (): Promise<any> => {
    return await get(url.QUALITY_CODE_NAME)
}

export const postSalesApi = async (payload:any): Promise<any> => {
    return await post(url.SALES_DATA,payload)
}

export const postInwardApi = async (payload:any): Promise<any> => {
    return await post(url.INWARD_DATA,payload)
}
export const postlegureSummaryApi = async (payload:any): Promise<any> => {
    return await post(url.LEGURE_SUMMARY_DATA,payload)
}
export const postlegureApi = async (payload:any): Promise<any> => {
    return await post(url.LEGURE_DATA,payload)
}

export const postGstReqistrationApi = async (payload: any): Promise<any> => {
    return await post(url.GST_REQ_DATA,payload)
}

export const postPendingApi = async (payload:any): Promise<any> => {
    return await post(url.PENDING_DATA,payload)
}