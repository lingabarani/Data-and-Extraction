import assert from "node:assert/strict";
import { test } from "node:test";

// Isolate the same-origin case: config.ts is evaluated once per process, so a
// previous test setting NEXT_PUBLIC_API_URL would otherwise poison this result.
delete process.env.NEXT_PUBLIC_API_URL;

globalThis.window = { location: { origin: "http://portal.local" } };
globalThis.localStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

test("same-origin API fallback does not double-prefix discovery paths", async () => {
  const { api } = await import("../src/lib/api.ts?sameOrigin");
  globalThis.fetch = async (url) => {
    assert.equal(url, "/api/v1/discovery/sources/status");
    return new Response(JSON.stringify([]));
  };
  assert.deepEqual(await api.discovery.getSourcesStatus(), []);
});