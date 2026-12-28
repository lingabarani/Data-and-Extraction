import assert from "node:assert/strict";
import { test } from "node:test";

test("missing trust scores remain unavailable; observed scores retain scale", async () => {
  const { normalizePercentScore, formatPercentScore } = await import("../src/lib/formatters.ts");
  assert.equal(normalizePercentScore(null), null);
  assert.equal(normalizePercentScore(undefined), null);
  assert.equal(formatPercentScore(null), "—");
  assert.equal(normalizePercentScore(0), 0);
  assert.equal(normalizePercentScore(0.82), 82);
  assert.equal(normalizePercentScore(82), 82);
});
