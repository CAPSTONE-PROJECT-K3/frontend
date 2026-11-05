import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const calls = [];
let response;
let failure;
globalThis.__aiTestApi = Object.fromEntries(["get", "post", "put"].map((method) => [method, async (...args) => {
  calls.push([method, ...args]);
  if (failure) throw failure;
  return { data: { data: response, message: "OK" } };
}]));
const source = (await readFile(new URL("../src/services/aiService.js", import.meta.url), "utf8"))
  .replace('import api from "./api";', 'const api = globalThis.__aiTestApi;')
  .replace('import { unwrap } from "./response";', 'const unwrap = (response) => response.data.data;');
const service = await import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);

test("uses backend routes, IDs and approval payload", async () => {
  response = { evaluation_id: 8 };
  assert.deepEqual(await service.triggerAiEvaluation(12), response);
  assert.deepEqual(calls.pop(), ["post", "/submissions/12/evaluations/ai"]);
  await service.triggerPlagiarismCheck(21);
  assert.deepEqual(calls.pop(), ["post", "/plagiarism-checks", { version_id: 21 }]);
  await service.submitAiApproval(8, "reviewed");
  assert.deepEqual(calls.pop(), ["put", "/evaluations/8/approve", { note: "reviewed" }]);
});
test("maps actual criteria and zero confidence without inventing findings", async () => {
  response = { evaluation_id: 8, submission_id: 12, status: "DRAFT", score: 0, confidence: 0,
    details: [{ criterion_id: 7, name: "Kriteria", score: 0, risk_flag: "HIGH", note: "Bukti kurang" }] };
  const data = await service.getAiEvaluation(8);
  assert.equal(data.confidenceRate, 0);
  assert.equal(data.aspects[0].key, 7);
  assert.equal(data.findings[0].text, "Bukti kurang");
});
test("propagates failures instead of simulated success", async () => {
  failure = new Error("offline");
  for (const invoke of [() => service.triggerAiEvaluation(12), () => service.triggerPlagiarismCheck(21), () => service.submitAiApproval(8)]) {
    await assert.rejects(invoke, /offline/);
  }
  failure = null;
});

test("rejects with a reason and starts manual evaluation through real endpoints", async () => {
  response = { evaluation_id: 32 };
  assert.deepEqual(await service.rejectAiEvaluation(8, "Bukti kurang"), response);
  assert.deepEqual(calls.pop(), ["put", "/evaluations/8/reject", { note: "Bukti kurang" }]);
  assert.deepEqual(await service.startManualEvaluation(8), response);
  assert.deepEqual(calls.pop(), ["post", "/evaluations/8/manual"]);
  response = { evaluation_id: 8, status: "DRAFT", rejected_at: "2026-11-06", rejection_note: "Bukti kurang", details: [] };
  const rejected = await service.getAiEvaluation(8);
  assert.equal(rejected.status, "REJECTED");
  assert.equal(rejected.rejectionNote, "Bukti kurang");
});
