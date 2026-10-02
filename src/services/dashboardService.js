import api from "./api";

export async function getContractorDashboard() {
  const { data } = await api.get("/contractor/dashboard");
  return data.data;
}
