import { get, post } from "../../api/api_helper";
import * as url from "../../api/api-constants";

export const postEmployee = async (payload: number): Promise<any> => {
    return await post(url.EMPLOYEE,payload);
};

export const getUrlImage = async (payload: any): Promise<any> => {
    return await post(url.EMPLOYEE_UPLOAD_DATA,payload);
};

export const getDepartmentApi = async (): Promise<any> => {
    return await get(url.EMPLOYEE_DEPARTMENT);
};

export const getDesignationById = async (id: number): Promise<any> => {
    return await get(`${url.EMPLOYEE_DESIGNATION}/${id}`);
};

export const getSubdepartmentById = async (id: number): Promise<any> => {
    return await get(`${url.EMPLOYEE_SUBDEPARTMENT}/${id}`);
};

export const postPaginationEmployeeApi = async (
    payload: number
  ): Promise<any> => {
    return await post(url.EMPLOYEE_VIEW, payload);
  };
