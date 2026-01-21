import { get, post } from "../../api/api_helper";

export const fetchPendingSalesBillListByLedgerIdApi = async (payload: any): Promise<any> => {
    return await get(`/payment/pendingBill/${payload}`);
};

export const fetchAdvancePaymentByPartyIdApi = async (payload: any): Promise<any> => {
    return await get(`payment/advance/${payload}`);
};

export const postInvoicePaymentsApi = async (payload: any): Promise<any> => {
    return await post(`payment/save`, payload);
};

export const postInvoiceAdvancePaymentsApi = async (payload: any): Promise<any> => {
    return await post(`payment/save/advance`, payload);
};
