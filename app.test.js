const test = require("node:test");
const assert = require("node:assert");
const { getStatus } = require("./app");

test("returns the application status", () => {
  assert.strictEqual(getStatus(), "Node.js CI/CD app is running");
});