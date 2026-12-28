import assert from "node:assert/strict";
import { test } from "node:test";

test("API base rejects credentials and unsupported schemes", async () => {
  const { resolveApiBaseUrl } = await import("../src/lib/config.ts");
  assert.equal(resolveApiBaseUrl(undefined), "/api");
  assert.equal(resolveApiBaseUrl("https://api.example.test"), "https://api.example.test/api");
  assert.throws(() => resolveApiBaseUrl("https://user:pass@api.example.test"), /credentials/);
  assert.throws(() => resolveApiBaseUrl("javascript:alert(1)"), /HTTP/);
});

test("logger redacts message and nested sensitive context before console output", async () => {
  const { logger } = await import("../src/lib/logger.ts");
  const output = [];
  const original = console.error;
  console.error = (...args) => output.push(args.join(" "));
  try {
    logger.error("Contact user@example.test Bearer example-token apiKey=sample-value", {
      auth: { access_token: "example-token", contact: "user@example.test" },
      phone: "+1 555 123 4567",
    });
  } finally {
    console.error = original;
  }
  const latest = logger.getBuffer().at(-1);
  assert.ok(latest);
  const serialized = JSON.stringify(latest);
  assert.equal(serialized.includes("example-token"), false);
  assert.equal(serialized.includes("sample-value"), false);
  assert.equal(serialized.includes("user@example.test"), false);
  assert.equal(serialized.includes("555 123 4567"), false);
  assert.equal(output.join(" ").includes("example-token"), false);
  assert.equal(output.join(" ").includes("sample-value"), false);
  assert.equal(output.join(" ").includes("user@example.test"), false);
  assert.deepEqual(logger.fromError(new Error("contact user@example.test")), { name: "Error" });
  assert.deepEqual(logger.fromError("plain failure"), { name: "Error" });
  assert.deepEqual(logger.fromError({ unexpected: true }), { name: "UnknownError" });
});
