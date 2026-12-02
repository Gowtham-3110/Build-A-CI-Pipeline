import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { add, multiply, isEven } from "../src/index.js";

describe("math utilities", () => {
  it("adds two numbers correctly", () => {
    assert.equal(add(2, 3), 5);
    assert.equal(add(-4, 4), 0);
  });

  it("throws TypeError when add receives non-numbers", () => {
    assert.throws(() => add("2", 3), TypeError);
  });

  it("multiplies two numbers correctly", () => {
    assert.equal(multiply(4, 5), 20);
    assert.equal(multiply(0, 99), 0);
  });

  it("checks whether an integer is even", () => {
    assert.equal(isEven(4), true);
    assert.equal(isEven(7), false);
    assert.throws(() => isEven(1.5), TypeError);
  });
});
