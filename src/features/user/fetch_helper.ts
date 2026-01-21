import { get, post } from "../../api/api_helper"
import * as url from "../../api/api-constants"

export const employeeIdApi = async (payload:string): Promise<any> => {
    return await get(`${url.GET_EMPLOTEE_DATA}/${payload}`)
}

export const permissionNameApi = async (): Promise<any> => {
    return await get(url.GET_PERMISSION_NAME)
}

export const permissionApi = async (payload:number): Promise<any> => {
    return await get(`${url.GET_PERMISSION}/${payload}`)
}

export const postUser = async (payload:number): Promise<any> => {
    return await post(url.GET_USER,payload)
}