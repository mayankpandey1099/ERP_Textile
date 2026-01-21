import * as url from "../../api/api-constants"
import { get, post, del } from "../../api/api_helper"

export const jetSequenceListApi = async (): Promise<any> => {
    return await get(url.JET_SEQUENCE_DATA)   
}

export const changeJetPrefernceApi = async (payload: any): Promise< any > => {
    return await post(url.UPDATE_JET_SEQUENCE_DATA, payload);
  };
export const labNoListApi = async (): Promise< any > => {
    return await get(url.LABNOS_LIST_API);
  };

  export const shadeNoListApi = async (): Promise< any > => {
    return await get(url.SHADENOS_API);
  };

  export const deleteRequestApi = async (payload: any): Promise<any> => {
    return await del(`${url.DEL_REQUEST_DATA}/${payload}`);
  };

  export const requestLotNoApi = async (payload:any): Promise<any> => {
    return await post(url.REQUEST_LOT_NO,payload);
  };
  
  export const postrequestDataApi = async (payload:any): Promise<any> => {
    return await post(url.REQUEST_POST_DATA,payload);
  };
  
  export const createShadeApi = async (payload:any): Promise<any> => {
    return await post(url.CREATE_SHADE_DATA,payload);
  };
  
  export const submitPlnReqAPI = async (payload: any): Promise<any> => {
    try {
      const response = await post(`process/request`, payload);
      return response.data;
    } catch (error) {
      console.error('Error making POST request:', error);
      throw error; 
    }
  };
  
  export const getProcessDetailsAPI = async(processId: any) : Promise<any> => {
    try {
      const response = await get(`/process/pln/${processId}`);
      return response.data;
    } catch ( error ) {
      console.log('error', error)
      throw error; 
    }
  }