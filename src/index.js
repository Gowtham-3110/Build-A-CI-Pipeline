/**
 * Adds two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
export function add(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Both arguments must be numbers");
  }
  return a + b;
}

/**
 * Multiplies two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
export function multiply(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Both arguments must be numbers");
  }
  return a * b;
}

/**
 * Returns true if the integer is even.
 * @param {number} n
 * @returns {boolean}
 */
export function isEven(n) {
  if (!Number.isInteger(n)) {
    throw new TypeError("Argument must be an integer");
  }
  return n % 2 === 0;
}
