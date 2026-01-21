import { post } from "../../api/api_helper"
import * as url from "../../api/api-constants"

export const postMaster = async (payload:number): Promise<any> => {
    return await post(url.POST_MASTER_DATA,payload)
}