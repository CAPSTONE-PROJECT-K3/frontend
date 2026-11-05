import api from "./api";
import { unwrap, unwrapList, loadAllPages } from "./response";

export async function getContractors(params = {}) {
  return loadAllPages((query) => api.get("/contractors", { params: query }), params);
}

export async function getContractor(id) {
  return unwrap(await api.get(`/contractors/${id}`));
}

export async function createContractor(payload) {
  return unwrap(await api.post("/contractors", payload));
}

export async function updateContractor(id, payload) {
  return unwrap(await api.put(`/contractors/${id}`, payload));
}

export async function updateContractorStatus(id, isActive) {
  return unwrap(await api.put(`/contractors/${id}/status`, { is_active: isActive }));
}

export async function getContractorCategories() {
  return unwrapList(await api.get("/contractor-categories"));
}
