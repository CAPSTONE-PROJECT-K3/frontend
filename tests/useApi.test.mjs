import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

// Exercise request transitions with a minimal hook runner; no browser or real API.
test("useApi isolates loading, errors and responses by path and reload", async () => {
  const state = [], effects = [], requests = [];
  let cursor = 0;
  const listeners = new Map();
  const previousWindow = globalThis.window;
  globalThis.window = {
    addEventListener: (name, callback) => listeners.set(name, callback),
    removeEventListener: (name) => listeners.delete(name),
  };
  globalThis.__apiHookTest = {
    useState(initial) {
      const index = cursor++;
      if (!(index in state)) state[index] = initial;
      return [state[index], (value) => { state[index] = typeof value === "function" ? value(state[index]) : value; }];
    },
    useEffect(callback, deps) {
      const index = cursor++;
      const previous = effects[index];
      if (previous && deps.every((value, i) => Object.is(value, previous.deps[i]))) return;
      previous?.cleanup?.();
      effects[index] = { deps, callback };
    },
    api: { get(path) {
      return new Promise((resolve, reject) => requests.push({ path, resolve, reject }));
    } },
  };
  const source = (await readFile(new URL("../src/hooks/useApi.js", import.meta.url), "utf8"))
    .replace('import { useEffect, useState } from "react";', 'const { useEffect, useState, api } = globalThis.__apiHookTest;')
    .replace('import api from "../services/api";', "");
  const { default: runHook } = await import("data:text/javascript;base64," + Buffer.from(source).toString("base64"));
  function render(path) {
    cursor = 0;
    const result = runHook(path);
    for (const effect of effects) {
      if (effect?.callback) {
        effect.cleanup = effect.callback();
        effect.callback = null;
      }
    }
    return result;
  }
  const settle = () => new Promise((resolve) => setImmediate(resolve));
  try {
    assert.equal(render(null).loading, false);
    assert.equal(requests.length, 0);
    assert.equal(render("/first").loading, true);
    assert.equal(render("/second").loading, true);
    requests[0].resolve({ data: { data: ["stale"] } });
    await settle();
    assert.equal(render("/second").data, null);
    requests[1].reject(new Error("offline"));
    await settle();
    let result = render("/second");
    assert.equal(result.loading, false);
    assert.equal(result.error, "offline");

    result.reload();
    result = render("/second");
    assert.equal(result.loading, true);
    assert.equal(result.error, "");
    requests[2].resolve({ data: { data: ["current"], meta: { total_pages: 2 } } });
    await settle();
    result = render("/second");
    assert.deepEqual(result.data, ["current"]);
    assert.equal(result.meta.total_pages, 2);
    assert.equal(result.loading, false);

    result = render(null);
    assert.equal(result.data, null);
    assert.equal(result.error, "");
    assert.equal(result.loading, false);

    render("/notifications");
    requests[3].resolve({ data: { data: ["notification"] } });
    await settle();
    assert.equal(render("/notifications").loading, false);
    listeners.get("notifications-changed")();
    assert.equal(render("/notifications").loading, true);
    requests[4].resolve({ data: { data: ["updated"] } });
    await settle();
    assert.deepEqual(render("/notifications").data, ["updated"]);
    render(null);
    assert.equal(listeners.size, 0);
  } finally {
    for (const effect of effects) effect?.cleanup?.();
    globalThis.window = previousWindow;
    delete globalThis.__apiHookTest;
  }
});
