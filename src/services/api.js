import axios from "axios";
import { getToken, clearSession } from "./session";

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

const api = axios.create({
  baseURL: apiUrl,
  headers: { Accept: "application/json" },
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = getToken();

  if (token) config.headers.Authorization = `Bearer ${token}`;

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const fields = error.response?.data?.errors;
    if (Array.isArray(fields) && fields.length) {
      error.response.data.message = fields.map((item) => item.message).join(" ");
    }
    if (error.response?.status === 401) { clearSession(); window.dispatchEvent(new Event("auth-expired")); }
    return Promise.reject(error);
  },
);

export default api;
