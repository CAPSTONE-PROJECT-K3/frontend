import api from "./api";
import { saveSession, clearSession, saveUser } from "./session";
import { unwrap } from "./response";

export async function login({ remember = false, ...credentials }) {
  const data = unwrap(await api.post("/login", credentials));
  saveSession(data.access_token || data.token, data.user, remember);
  return data;
}
export async function logout() {
  try { await api.post("/logout"); }
  finally { clearSession(); }
}
export async function getCurrentUser() {
  const user = unwrap(await api.get("/user"));
  saveUser(user);
  return user;
}
export async function updateProfile(payload) { return unwrap(await api.put("/user", payload)); }
export async function changePassword(payload) { return unwrap(await api.put("/user/password", payload)); }
export async function forgotPassword(email) { return unwrap(await api.post("/forgot-password", { email })); }
export async function resetPassword(payload) { return unwrap(await api.post("/reset-password", payload)); }
