import { get, post, put } from "../../api/api_helper";
import * as url from "../../api/api-constants";

interface PartyPayload {
  id: string;
}

export const getMasterQualityApi = async (): Promise<any> => {
  return await get(url.MASTER_NAME);
};

export const postPartyApi = async (payload: any): Promise<any> => {
  return await post(url.PARTY_ADD, payload);
};

export const getPartyByIdDataApi = async (payload: number): Promise<any> => {
  return await get(`${url.PARTY_DETAILS_BY_ID}/${payload}`);
};

export const putPartyDataApi = async (payload: PartyPayload): Promise<any> => {
  return await put(`${url.PARTY_EDIT_DATA}/${payload.id}`, payload);
};

export const postPartyViewApi = async (payload:any): Promise<any> => {
  return await post(url.PARTY_VIEW,payload)
}

export const getAddressByPartyIdApi = async (payload: number): Promise<any> =>{
  return await get(`${url.PARTY_ADDRESS}/${payload}`);
}
