import assert from "node:assert/strict";
import test from "node:test";
import { projectFor } from "./catalog.mjs";

test("a nested checkout wins over its parent, but not over a sibling prefix", () => {
  const parent = { root: "/work/app" };
  const child = { root: "/work/app/api/" };
  assert.equal(projectFor([parent, child], "/work/app/api/src"), child);
  assert.equal(projectFor([child, parent], "/work/app/api-docs"), parent);
  assert.equal(projectFor([parent], "/work/apple"), null);
});

test("Windows matches mixed path separators and casing", { skip: process.platform !== "win32" }, () => {
  const project = { root: "C:\\My Projects\\App\\" };
  assert.equal(projectFor([project], "c:/my projects/APP/src"), project);
  assert.equal(projectFor([project], "C:\\My Projects\\App"), project);
  assert.equal(projectFor([project], "C:\\My Projects\\App2"), null);
});

test("Unix paths keep their case and literal backslashes", { skip: process.platform === "win32" }, () => {
  const project = { root: "/work/App" };
  assert.equal(projectFor([project], "/work/app"), null);
  assert.equal(projectFor([project], "/work/App\\src"), null);
});
