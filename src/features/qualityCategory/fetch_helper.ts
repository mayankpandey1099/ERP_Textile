import { post } from "../../api/api_helper"
import * as url from "../../api/api-constants"

export const postQualityCategoryApi = async (payload:any): Promise<any> => {
    return await post(url.QUALITY_CATEGORY,payload)
}