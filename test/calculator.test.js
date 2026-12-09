const test = require("node:test");
const assert = require("node:assert");

const calculator = require("../src/calculator.js");

test("addition works", () => {
    assert.strictEqual(calculator.add(5, 3), 8);
});

test("subtraction works", () => {
    assert.strictEqual(calculator.subtract(5, 3), 2);
});

test("multiplication works", () => {
    assert.strictEqual(calculator.multiply(5, 3), 15);
});

test("division works", () => {
    assert.strictEqual(calculator.divide(10, 2), 5);
});

test("division by zero throws an error", () => {
    assert.throws(() => calculator.divide(10, 0));
});
