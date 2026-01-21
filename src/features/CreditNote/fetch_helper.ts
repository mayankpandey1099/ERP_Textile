import { post, get, del} from "../../api/api_helper"
import * as url from "../../api/api-constants"

export const fetchCreditNoteApi = async (payload:any): Promise<any> => {
    const data = await post(url.CREDIT_NOTE,payload)
    return data;
}

export const fetchCreditNoteDataForApprovelApi = async (payload:any): Promise<any> => {
    const data = await post(url.CREDIT_NOTE_VIEW,payload)
    return data;
}

export const fetchDebitNoteDataForApprovelApi = async (payload:any): Promise<any> => {
    const data = await post(`${url.CREDIT_NOTE_VIEW}/dbn`,payload)
    return data;
}

export const fetchViewListApi = async (payload:any): Promise<any> => {
    const data = await post(url.CREDIT_NOTE_LIST,payload)
    return data;
}

export const fetchDebitViewListApi = async (payload:any): Promise<any> => {
    const data = await post(`${url.CREDIT_NOTE_LIST}/dbn`,payload)
    return data;
}

export const creditNoteApprovelApi = async (payload: number): Promise<any> => {
    return await get(`${url.CREDIT_NOTE}/${payload}`);
  };

  export const debitNoteApprovelApi = async (payload: number): Promise<any> => {
    return await get(`${url.CREDIT_NOTE}/${payload}`);
  };

  export const printCreditNoteApi = async (payload: string): Promise<any> => {
    return await get(`${url.CREDIT_NOTE}/print/${payload}`);
  };

  export const deleteCreditNoteApi = async (payload: number): Promise<any> => {
    return await del(`${url.CREDIT_NOTE}/${payload}`);
  };

