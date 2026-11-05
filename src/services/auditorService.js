import api from "./api";
import { unwrap, loadAllPages } from "./response";

export async function getAuditors(params = {}) {
  return loadAllPages((query) => api.get("/auditors", { params: query }), params);
}

export async function createAuditor(payload) {
  return unwrap(await api.post("/auditors", payload));
}

export async function updateAuditor(id, payload) {
  return unwrap(await api.put(`/auditors/${id}`, payload));
}
