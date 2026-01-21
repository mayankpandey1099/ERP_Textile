import { get ,post, put } from "../../api/api_helper"
import * as url from "../../api/api-constants"

interface StockPayload {
    id: string;
  }

export const qualityBYPartyIdApi = async (payload:number): Promise<any> => {
    return await get(`${url.QUALITY_BY_PARTY_ID}/${payload}`)   
}

export const greigeInwardDivideApi = async (payload:any): Promise<any> => {
    return await post(url.GREIGE_INWARD_DIVIDE,payload)
}

export const greigeInwardPrintApi = async (payload:any): Promise<any> => {
    return await post(url.GREIGE_INWARD_PRINT,payload)
}

export const greigeInwardVerifyApi = async (payload: any): Promise<any> => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return await post(url.GREIGE_INWARD_VERIFY,payload)
}

export const greigeInwardLotNumberApi = async (): Promise<any> => {
    return await get(url.GREIGE_INWARD_LOT_NUMBER)
}

export const greigeInwardViewApi = async (payload:any): Promise<any> => {
    return await post(url.GREIGE_INWARD_VIEW,payload)
}

export const greigeInwardPrintJobCard = async (payload:number): Promise<any> => {
    return await get(`${url.GREIGE_INWARD_PRINT_JOB_CARD}/${payload}`)
}

export const greigeInwardEditData = async (payload:number): Promise<any> => {
    return await get(`${url.GREIGE_INWARD_EDIT_DATA}/${payload}`)
}

export const greigeInwardPutApiData = async (payload: StockPayload): Promise<any> => {
    return await put(`${url.GREIGE_INWARD_PUT_DATA}/${payload.id}`, payload);
  };