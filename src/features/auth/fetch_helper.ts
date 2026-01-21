import { post, del } from "../../api/api_helper"
import * as url from "../../api/api-constants"

export const postLoginApi = async (payload:any): Promise<any> => {
    return await post(url.LOGIN_API,payload)
}
export const postLogoutApi = async (payload:any): Promise<any> => {
    return await del(`${url.LOGOUT_API}/${payload}`)
}