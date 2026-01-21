import axios from "axios"
import { LOGIN_USER_TOKEN_LOCALSTORAGE_KEY } from "../constants/constants"

const API_URL = import.meta.env.VITE_APP_BASE_URL

const axiosApi = axios.create({
  baseURL: API_URL,
})

axiosApi.interceptors.request.use(
    config => {
      const token = getLoggedInUserToken();
      if (token !== null && token !== undefined) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
     async (error) => await Promise.reject(error)
  );

export async function get(url: string, config: Record<string, any> = {}): Promise<any>{
  return await axiosApi.get(url, { ...config })
}

export async function post(url: string, data:any, config: Record<string, any> = {}): Promise<any>{
  return await axiosApi.post(url,data, { ...config })
}

export async function put(url: string, data:any, config: Record<string, any> = {}): Promise<any>{
  return await axiosApi.put(url,data, { ...config })
}

export async function del(url: string, config: Record<string, any> = {}): Promise<any>{
  return await axiosApi.delete(url, { ...config })
}

function getLoggedInUserToken(): string | null {
  const tokenString = localStorage.getItem(LOGIN_USER_TOKEN_LOCALSTORAGE_KEY);
  // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
  const token = tokenString !== null ? tokenString : null;
  return token;
}
