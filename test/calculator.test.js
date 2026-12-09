const test = require("node:test");
const assert = require("node:assert");

const {
    calculateSubtotal,
    calculateDiscount,
    calculateFinalPrice
} = require("../src/calculator");

const items = [
    { name: "Laptop", price: 800, quantity: 1 },
    { name: "Mouse", price: 50, quantity: 1 },
    { name: "Keyboard", price: 100, quantity: 1 }
];

test("calculate order subtotal", () => {
    assert.strictEqual(calculateSubtotal(items), 950);
});

test("calculate 10 percent discount", () => {
    assert.strictEqual(calculateDiscount(950, 10), 95);
});

test("calculate final order price", () => {
    assert.strictEqual(calculateFinalPrice(items, 10), 855);
});

test("zero discount returns original price", () => {
    assert.strictEqual(calculateFinalPrice(items, 0), 950);
});

test("100 percent discount returns zero", () => {
    assert.strictEqual(calculateFinalPrice(items, 100), 0);
});

test("negative discount is rejected", () => {
    assert.throws(() => calculateDiscount(950, -10));
});

test("discount above 100 percent is rejected", () => {
    assert.throws(() => calculateDiscount(950, 110));
});
