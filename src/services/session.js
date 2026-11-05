export function getToken() { return localStorage.getItem("access_token") || sessionStorage.getItem("access_token"); }
export function clearSession() {
  for (const storage of [localStorage, sessionStorage]) {
    storage.removeItem("access_token"); storage.removeItem("user");
  }
}
export function saveSession(token, user, remember) {
  clearSession();
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem("access_token", token); storage.setItem("user", JSON.stringify(user));
}
export function saveUser(user) {
  const storage = localStorage.getItem("access_token") ? localStorage : sessionStorage;
  storage.setItem("user", JSON.stringify(user));
}
