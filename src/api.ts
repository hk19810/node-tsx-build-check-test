import axios, { type AxiosRequestConfig } from "axios";

export const api = axios.create({ baseURL: "/api" });

api.interceptors.request.use((config: AxiosRequestConfig) => {
  config.headers = { ...config.headers, Authorization: "Bearer token" };
  return config;
});
