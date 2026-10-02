import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: apiUrl,
  headers: { Accept: "application/json" },
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");

  if (token) config.headers.Authorization = `Bearer ${token}`;

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) localStorage.removeItem("access_token");
    return Promise.reject(error);
  },
);

export async function initializeSanctum() {
  await axios.get(`${backendUrl}/sanctum/csrf-cookie`, {
    withCredentials: true,
  });
}

export default api;
