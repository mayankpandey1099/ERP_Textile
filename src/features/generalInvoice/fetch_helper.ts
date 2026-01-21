import { get, post} from "../../api/api_helper"
import * as url from "../../api/api-constants"

export const invoiceApi = async (payload:any): Promise<any> => {
    return await post(url.DISPATCH_MANUAL,payload)
}

export const fetchInvoiceCategoryApi = async (): Promise<any> => {
    return await get(url.INVOICE_CATEGORY)
}
