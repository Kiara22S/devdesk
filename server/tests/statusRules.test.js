const test = require("node:test");
const assert = require("node:assert");

const { canChangeStatus } = require("../utils/statusRules");

test("open to in-progress is allowed", () => {
    assert.strictEqual(canChangeStatus("open", "in-progress"), true);
});

test("in-progress to resolved is allowed", () => {
    assert.strictEqual(canChangeStatus("in-progress", "resolved"), true);
});

test("resolved to open is allowed", () => {
    assert.strictEqual(canChangeStatus("resolved", "open"), true);
});

test("same status is allowed", () => {
    assert.strictEqual(canChangeStatus("open", "open"), true);
});

test("open to resolved is rejected", () => {
    assert.strictEqual(canChangeStatus("open", "resolved"), false);
});

test("in-progress to open is rejected", () => {
    assert.strictEqual(canChangeStatus("in-progress", "open"), false);
});

test("resolved to in-progress is rejected", () => {
    assert.strictEqual(canChangeStatus("resolved", "in-progress"), false);
});
