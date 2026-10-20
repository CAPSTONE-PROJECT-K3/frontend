import api from "./api";
import { unwrap, unwrapList } from "./response";

export async function getEvaluationCriteria(params = {}) {
  return unwrapList(await api.get("/evaluation-criteria", { params }));
}

export async function createEvaluationCriterion(payload) {
  return unwrap(await api.post("/evaluation-criteria", payload));
}

export async function updateEvaluationCriterion(id, payload) {
  return unwrap(await api.put(`/evaluation-criteria/${id}`, payload));
}

export async function getEvaluationTemplates(params = {}) {
  return unwrapList(await api.get("/evaluation-templates", { params }));
}

export async function getEvaluationTemplate(id) {
  return unwrap(await api.get(`/evaluation-templates/${id}`));
}

export async function createEvaluationTemplate(payload) {
  return unwrap(await api.post("/evaluation-templates", payload));
}

export async function updateEvaluationTemplateStatus(id, isActive) {
  return unwrap(await api.put(`/evaluation-templates/${id}/status`, { is_active: isActive }));
}
