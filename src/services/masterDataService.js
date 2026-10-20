import api from "./api";
import { unwrapList } from "./response";

export async function getJobTypes(params = {}) {
  return unwrapList(await api.get("/job-types", { params }));
}
