import assert from "node:assert/strict";
import { test } from "node:test";

const storage = new Map();
globalThis.window = { location: { origin: "http://portal.local" } };
globalThis.localStorage = {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
  removeItem: (key) => storage.delete(key),
};

test("explicit backend base, token fencing, and 204 response", async () => {
  process.env.NEXT_PUBLIC_API_URL = "http://127.0.0.1:18000/api/";
  const { api, setAuth, withAuthToken } = await import("../src/lib/api.ts?explicit");
  setAuth("unit-test-token", {});
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push([url, options]);
    return new Response(null, { status: 204 });
  };
  assert.equal(await api.get("/auth/me"), undefined);
  assert.equal(calls[0][0], "http://127.0.0.1:18000/api/auth/me");
  assert.equal(calls[0][1].credentials, "include");
  assert.equal(calls[0][1].headers.Authorization, undefined);
  assert.equal(storage.get("dataextraction_token"), undefined);
  assert.equal(withAuthToken("/api/stream").includes("token="), false);
  await assert.rejects(api.get("https://unrelated.example/api/auth/me"), /outside/);
  assert.throws(() => withAuthToken("https://unrelated.example/api/stream"), /outside/);
  assert.equal(calls.length, 1);
});

test("logout request reaches the cookie-clearing endpoint with credentials", async () => {
  process.env.NEXT_PUBLIC_API_URL = "http://127.0.0.1:18000/api";
  const { api } = await import("../src/lib/api.ts?logout");
  let called = false;
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "http://127.0.0.1:18000/api/auth/logout");
    assert.equal(options.method, "POST");
    assert.equal(options.credentials, "include");
    assert.equal(options.headers.Authorization, undefined);
    called = true;
    return new Response(JSON.stringify({ status: "ok" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };
  assert.deepEqual(await api.post("/auth/logout", {}), { status: "ok" });
  assert.equal(called, true);
});

test("a 401 clears cached identity and emits the auth-cleared event", async () => {
  process.env.NEXT_PUBLIC_API_URL = "http://127.0.0.1:18000/api";
  const { api, AUTH_CLEARED_EVENT } = await import("../src/lib/api.ts?expiredSession");
  storage.set("dataextraction_user", "stale-profile");
  const events = [];
  globalThis.window.dispatchEvent = (event) => { events.push(event.type); return true; };
  globalThis.fetch = async () => new Response(null, { status: 401 });
  await assert.rejects(api.get("/leads"), /HTTP 401/);
  assert.equal(storage.has("dataextraction_user"), false);
  assert.deepEqual(events, [AUTH_CLEARED_EVENT]);
});

test("direct download reader accepts bounded content and rejects both size paths", async () => {
  const { readBoundedDownload } = await import("../src/lib/api.ts?download");
  const bounded = new Response(new Uint8Array([1, 2, 3]));
  assert.deepEqual(new Uint8Array(await (await readBoundedDownload(bounded, 3)).arrayBuffer()), new Uint8Array([1, 2, 3]));

  const declared = new Response(new Uint8Array([1]), { headers: { "content-length": "6" } });
  await assert.rejects(readBoundedDownload(declared, 5), /size limit/);

  const streamed = new Response(new ReadableStream({
    start(controller) {
      controller.enqueue(new Uint8Array([1, 2, 3]));
      controller.enqueue(new Uint8Array([4, 5, 6]));
      controller.close();
    },
  }));
  await assert.rejects(readBoundedDownload(streamed, 5), /size limit/);
});
