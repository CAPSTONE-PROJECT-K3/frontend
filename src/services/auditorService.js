import api from "./api";
import { unwrap, unwrapList } from "./response";

export async function getAuditors(params = {}) {
  return unwrapList(await api.get("/auditors", { params }));
}

export async function createAuditor(payload) {
  return unwrap(await api.post("/auditors", payload));
}

export async function updateAuditor(id, payload) {
  return unwrap(await api.put(`/auditors/${id}`, payload));
}
