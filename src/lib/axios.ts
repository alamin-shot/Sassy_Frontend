import axios from "axios";
import type { ApiResponse } from "@/types/api.types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, 
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});


api.interceptors.response.use(
  (response) => {
    const body = response.data as ApiResponse<unknown>;
    
    if (body.success === false) {
      return Promise.reject(new Error(body.message || "Request failed"));
    }
   
    return { ...response, data: body.data ?? body };
  },
  async (error) => {
    if (
      error.response?.status === 401 &&
      !error.config?.url?.includes("/auth/refresh")
    ) {
      // Attempt token refresh
      try {
        await api.post("/auth/refresh");
        // Retry original request
        return api(error.config);
      } catch {
        // Refresh failed — redirect to login if not already there
        if (
          typeof window !== "undefined" &&
          !window.location.pathname.includes("/login")
        ) {
          window.location.href = "/login";
        }
        return Promise.reject(error);
      }
    }
    return Promise.reject(error);
  },
);

export default api;
