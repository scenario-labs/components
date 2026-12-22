// tools/repositories.json: the list scripts go through, and its checks.

import test from "node:test";
import assert from "node:assert/strict";
import { checkRepositories, loadRepositories } from "../tools/repositories.ts";

test("the list loads, and filters by kind", () => {
  const all = loadRepositories();
  const plugins = loadRepositories("plug-in");
  assert.ok(plugins.length > 0 && plugins.length < all.length);
  assert.ok(plugins.every((r) => r.kind === "plug-in"));
  assert.ok(plugins.some((r) => r.repository === "scenario-labs/maya-plugin"));
  assert.ok(plugins.some((r) => r.repository === "scenario-labs/after-effects-plugin" && r.mcp === "local"));
});

test("a broken entry says what is wrong", () => {
  const ok = { repository: "scenario-labs/x", name: "X", kind: "site", description: "X." };
  assert.throws(() => checkRepositories([]), /at least one/);
  assert.throws(() => checkRepositories([{ ...ok, repository: "x" }]), /owner\/name/);
  assert.throws(() => checkRepositories([{ ...ok, repository: ["scenario-labs/x"] }]), /owner\/name/);
  assert.throws(() => checkRepositories([ok, ok]), /listed twice/);
  assert.throws(() => checkRepositories([{ ...ok, kind: "app" }]), /"kind"/);
  assert.throws(() => checkRepositories([{ ...ok, description: "" }]), /"description"/);
  assert.throws(() => checkRepositories([{ ...ok, kind: "plug-in" }]), /"mcp" must be/);
  assert.throws(() => checkRepositories([{ ...ok, kind: "plug-in", mcp: "yes" }]), /"mcp" must be/);
  assert.throws(() => checkRepositories([{ ...ok, mcp: "local" }]), /plug-ins only/);
});
