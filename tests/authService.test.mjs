import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const storage = () => { const data = new Map(); return { getItem: (k) => data.get(k) ?? null, setItem: (k,v) => data.set(k,v), removeItem: (k) => data.delete(k) }; };
globalThis.localStorage = storage(); globalThis.sessionStorage = storage();
const moduleUrl = (source) => `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
const sessionUrl = moduleUrl(await readFile(new URL("../src/services/session.js", import.meta.url), "utf8"));
const session = await import(sessionUrl);
let failure; let response; const calls = [];
globalThis.__authApi = Object.fromEntries(["get", "post", "put"].map((method) => [method, async (...args) => { calls.push([method, ...args]); if (failure) throw failure; return { data: { data: response } }; }]));
const source = (await readFile(new URL("../src/services/authService.js", import.meta.url), "utf8"))
  .replace('import api from "./api";', 'const api = globalThis.__authApi;')
  .replace('from "./session"', `from "${sessionUrl}"`)
  .replace('import { unwrap } from "./response";', 'const unwrap = (response) => response.data.data;');
const auth = await import(moduleUrl(source));
test("login uses only server-issued tokens and honors remember me", async () => {
  response = { access_token: "test-token", user: { name: "Test" } };
  await auth.login({ email: "test@example.com", password: "secret", remember: false });
  assert.equal(localStorage.getItem("access_token"), null);
  assert.equal(session.getToken(), "test-token");
  assert.deepEqual(calls.pop(), ["post", "/login", { email: "test@example.com", password: "secret" }]);
  await auth.login({ email: "test@example.com", password: "secret", remember: true });
  assert.equal(localStorage.getItem("access_token"), "test-token");
  assert.equal(sessionStorage.getItem("access_token"), null);
});
test("login, profile, password and recovery failures cannot produce fake success", async () => {
  failure = new Error("offline");
  for (const call of [() => auth.login({ email: "admin@csms.com", password: "password123" }), () => auth.getCurrentUser(), () => auth.updateProfile({}), () => auth.changePassword({}), () => auth.forgotPassword("test@example.com"), () => auth.resetPassword({})]) await assert.rejects(call, /offline/);
  await assert.rejects(() => auth.logout(), /offline/);
  assert.equal(session.getToken(), null);
  failure = null;
});

test("master lists collect every backend page", async () => {
  const responseSource = await readFile(new URL("../src/services/response.js", import.meta.url), "utf8");
  const { loadAllPages } = await import(moduleUrl(responseSource));
  const visited = [];
  const result = await loadAllPages(async (params) => {
    visited.push(params.page);
    return { data: { data: [{ id: params.page }], meta: { total_pages: 3 } } };
  });
  assert.deepEqual(visited, [1, 2, 3]);
  assert.deepEqual(result.data, [{ id: 1 }, { id: 2 }, { id: 3 }]);
});
