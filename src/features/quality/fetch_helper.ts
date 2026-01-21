import { get ,post, put } from "../../api/api_helper"
import * as url from "../../api/api-constants"

interface QualityPayload {
  id: string;
}

export const getQualityCategoryNameApi = async (): Promise<any> => {
    return await get(url.QUALITY_CATEGORY_BY_NAME)   
}

export const getPartyNameApi = async (): Promise<any> => {
    return await get(url.PARTY_ADD_BY_NAME)   
}

export const postQualityApi = async (payload:any): Promise<any> => {
    return await post(url.QUALITY,payload)
}
export const postQualityViewApi = async (payload:any): Promise<any> => {
    return await post(url.QUALITY_VIEW,payload)
  }
  
export const putQualityApiData = async (payload: QualityPayload): Promise<any> => {
    return await put(`${url.QUALITY_EDIT_DATA}/${payload.id}`, payload);
};